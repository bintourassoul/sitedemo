import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERIA_ITEMS } from '../data/restaurantData';

export const GalleriaSection: React.FC = () => {
  const stripRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Gestion du glisser à la souris (drag-to-scroll)
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = stripRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragState.current.isDown || !stripRef.current) return;
    e.preventDefault();
    const x = e.pageX - stripRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    stripRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  const handleScroll = () => {
    const el = stripRef.current;
    if (!el) return;
    const maxScroll = Math.max(el.scrollWidth - el.clientWidth, 1);
    const ratio = Math.min(Math.max(el.scrollLeft / maxScroll, 0), 1);
    const idx = Math.round(ratio * (GALLERIA_ITEMS.length - 1));
    setActiveIndex(idx);
  };

  const scrollByCard = (dir: -1 | 1) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERIA_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERIA_ITEMS.length) % GALLERIA_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  const currentItem = GALLERIA_ITEMS[activeIndex] || GALLERIA_ITEMS[0];

  return (
    <section
      id="galerie"
      className="relative border-t border-[#efe6d0]/[0.07] bg-[#0a0906] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-16">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#c9a84c]">
              Instants choisis
            </p>
            <h2 className="mt-3 font-display text-5xl sm:text-6xl font-light text-[#efe6d0]">
              La <em className="italic font-normal text-[#f2dc9c]">galleria</em>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8b7f68]">
              Faites défiler ou glissez
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Image précédente"
                onClick={() => scrollByCard(-1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#efe6d0]/15 text-[#efe6d0] transition-colors hover:border-[#c9a84c] hover:text-[#f2dc9c] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Image suivante"
                onClick={() => scrollByCard(1)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#efe6d0]/15 text-[#efe6d0] transition-colors hover:border-[#c9a84c] hover:text-[#f2dc9c] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Pellicule horizontale glissable */}
      <ul
        ref={stripRef}
        data-cursor="Glisser"
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className="mt-12 flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar px-5 sm:px-10 lg:px-16 pb-4 select-none cursor-grab active:cursor-grabbing"
      >
        {GALLERIA_ITEMS.map((item, idx) => (
          <li
            key={item.id}
            className="shrink-0 w-[16.5rem] sm:w-[20rem] md:w-[22rem]"
          >
            <figure
              onClick={() => {
                if (!dragState.current.moved) {
                  setLightboxIdx(idx);
                }
              }}
              className="group relative overflow-hidden rounded-3xl border border-[#efe6d0]/10 bg-[#14110b] shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0906]/90 via-transparent to-transparent opacity-85 transition-opacity group-hover:opacity-100" />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#c9a84c]">
                  {String(idx + 1).padStart(2, '0')} · {item.subtitle}
                </span>
                <span className="mt-1 block font-display text-2xl font-light text-[#efe6d0] group-hover:text-[#f2dc9c] transition-colors">
                  {item.title}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {/* Compteur inférieur dynamique 01 / 12 + Légende */}
      <div className="mx-auto mt-8 flex max-w-7xl items-center justify-between px-5 sm:px-10 lg:px-16 text-sm">
        <p className="font-sans-ui tracking-[0.2em] text-[#efe6d0] tabular-nums">
          <span className="text-[#f2dc9c] font-medium">
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className="text-[#8b7f68]">
            {' '}
            / {String(GALLERIA_ITEMS.length).padStart(2, '0')}
          </span>
        </p>

        <p className="font-display italic text-xl sm:text-2xl text-[#c4b9a2]">
          {currentItem.title}
        </p>
      </div>

      {/* Visionneuse plein écran (Lightbox) */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={GALLERIA_ITEMS[lightboxIdx].title}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0a0906]/95 backdrop-blur-xl p-4 sm:p-8"
        >
          <button
            type="button"
            aria-label="Fermer l'aperçu"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-6 right-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#efe6d0]/20 bg-[#14110b] text-[#efe6d0] hover:border-[#c9a84c] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Photo précédente"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + GALLERIA_ITEMS.length) % GALLERIA_ITEMS.length
              );
            }}
            className="absolute left-4 sm:left-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#efe6d0]/20 bg-[#14110b]/90 text-[#efe6d0] hover:border-[#c9a84c] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] max-w-3xl overflow-hidden rounded-3xl border border-[#c9a84c]/30 bg-[#110f0a] shadow-2xl"
          >
            <img
              src={GALLERIA_ITEMS[lightboxIdx].image}
              alt={GALLERIA_ITEMS[lightboxIdx].title}
              className="max-h-[72vh] w-full object-contain bg-[#080705]"
            />
            <div className="flex items-center justify-between px-6 py-4 border-t border-[#efe6d0]/10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#c9a84c]">
                  {GALLERIA_ITEMS[lightboxIdx].subtitle}
                </p>
                <p className="font-display text-2xl text-[#efe6d0]">
                  {GALLERIA_ITEMS[lightboxIdx].title}
                </p>
              </div>
              <span className="text-xs tracking-[0.2em] text-[#8b7f68] tabular-nums">
                {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
                {String(GALLERIA_ITEMS.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <button
            type="button"
            aria-label="Photo suivante"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % GALLERIA_ITEMS.length);
            }}
            className="absolute right-4 sm:right-8 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#efe6d0]/20 bg-[#14110b]/90 text-[#efe6d0] hover:border-[#c9a84c] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
};
