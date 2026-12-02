import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SCROLL_CHAPTERS } from '../data/restaurantData';
import { RotatingSealCta } from './BrandMark';

export const ScrollJourney: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const totalScrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      setScrollProgress(scrolled / totalScrollable);

      // Déterminer quel chapitre est le plus centré à l'écran
      const viewportMid = window.innerHeight * 0.48;
      let currentIdx = 0;
      chapterRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= viewportMid) {
          currentIdx = idx;
        }
      });
      setActiveChapter(currentIdx);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToChapter = (index: number) => {
    const target = chapterRefs.current[index];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Parcours immersif au cœur du restaurant Site de Démo"
      className="relative bg-[#0a0906] text-[#efe6d0] isolate"
    >
      {/* Scène visuelle plein écran sticky */}
      <div className="sticky top-0 z-0 h-[100dvh] w-full overflow-hidden bg-[#0a0906]">
        {/* Couches d'images atmosphériques en fondu enchaîné */}
        <div aria-hidden="true" className="absolute inset-0">
          {SCROLL_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeChapter;
            return (
              <figure
                key={chapter.id}
                className={`absolute inset-0 m-0 h-full w-full transition-all duration-[1100ms] ease-out ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              >
                <img
                  src={chapter.image}
                  alt=""
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover object-center"
                />
              </figure>
            );
          })}

          {/* Voiles éditoriaux sombres garantissant un contraste parfait du texte */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0906]/92 via-[#0a0906]/62 to-[#0a0906]/28" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0906] via-transparent to-[#0a0906]/55" />
        </div>

        {/* Barre de progression dorée supérieure */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 z-20 h-[2px] bg-[#efe6d0]/12"
        >
          <span
            className="block h-full w-full origin-left bg-gradient-to-r from-[#9e7e2f] via-[#f2dc9c] to-[#c9a84c] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Navigation par chapitres du parcours */}
        <nav
          aria-label="Chapitres de la visite"
          className="absolute top-[4.5rem] sm:top-20 right-4 sm:right-8 lg:right-12 z-20 flex flex-wrap items-center justify-end gap-1 sm:gap-2"
        >
          {SCROLL_CHAPTERS.map((chap, idx) => {
            const isCurrent = idx === activeChapter;
            return (
              <button
                key={chap.id}
                type="button"
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => scrollToChapter(idx)}
                className={`px-2.5 py-1.5 text-[10px] sm:text-xs uppercase tracking-[0.18em] transition-all cursor-pointer rounded-full ${
                  isCurrent
                    ? 'text-[#f2dc9c] bg-[#0a0906]/65 border border-[#c9a84c]/55 shadow-sm'
                    : 'text-[#c4b9a2]/80 hover:text-[#efe6d0] bg-[#0a0906]/35 border border-transparent'
                }`}
              >
                <span>{chap.routeLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bandes narratives superposées au fur et à mesure du défilement */}
      <div className="relative z-10 -mt-[100dvh]">
        {SCROLL_CHAPTERS.map((chapter, idx) => {
          const HeadingTag = idx === 0 ? 'h1' : 'h2';
          return (
            <article
              key={chapter.id}
              id={chapter.id}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              style={{ minHeight: `${chapter.minHeightVh}dvh` }}
              className="relative flex items-center"
            >
              <div className="sticky top-0 flex min-h-[100dvh] w-full items-center px-5 py-24 sm:px-10 lg:px-20">
                <div className="max-w-xl rounded-3xl bg-[#0a0906]/58 p-6 sm:p-10 backdrop-blur-md border border-[#efe6d0]/[0.07] shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                  {chapter.kicker && (
                    <p className="mb-3 text-[11px] sm:text-xs font-medium uppercase tracking-[0.26em] text-[#c9a84c]">
                      {chapter.kicker}
                    </p>
                  )}

                  <HeadingTag className="font-display text-4xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-tight text-[#efe6d0]">
                    {chapter.title}
                  </HeadingTag>

                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#c4b9a2]">
                    {chapter.body}
                  </p>

                  {chapter.tags && chapter.tags.length > 0 && (
                    <ul className="mt-6 flex flex-wrap items-center gap-2">
                      {chapter.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/[0.08] px-3.5 py-1 text-[11px] uppercase tracking-[0.18em] text-[#f2dc9c]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  {chapter.showHeroActions && (
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                      <a
                        href="#reservation"
                        data-cursor="Réserver"
                        className="group inline-flex items-center gap-3 rounded-full bg-[#c9a84c] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0a0906] transition-all duration-300 hover:bg-[#f2dc9c]"
                      >
                        <span>Réserver une table</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>

                      <a
                        href="#carte"
                        data-cursor="Découvrir"
                        className="group inline-flex items-center gap-2.5 border-b border-[#efe6d0]/35 pb-1 text-xs uppercase tracking-[0.2em] text-[#efe6d0] transition-colors hover:border-[#c9a84c] hover:text-[#f2dc9c]"
                      >
                        <span>Voir la carte</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>

                      <span
                        aria-hidden="true"
                        className="ml-auto hidden sm:inline-flex items-center gap-2.5 text-[10px] uppercase tracking-[0.24em] text-[#c4b9a2]"
                      >
                        <span className="h-8 w-[1px] bg-[#c9a84c] animate-scroll-cue" />
                        <span>Défiler</span>
                      </span>
                    </div>
                  )}

                  {chapter.showSealActions && (
                    <div className="mt-8 flex flex-wrap items-center gap-7">
                      <RotatingSealCta href="#reservation" />
                      <a
                        href="#carte"
                        data-cursor="Découvrir"
                        className="group inline-flex items-center gap-2.5 border-b border-[#c9a84c]/50 pb-1.5 text-xs uppercase tracking-[0.22em] text-[#efe6d0] transition-colors hover:border-[#f2dc9c] hover:text-[#f2dc9c]"
                      >
                        <span>Découvrir la carte</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
