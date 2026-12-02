import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';

interface IntroDoorsProps {
  isOpen: boolean;
  onEnter: (withSound: boolean) => void;
}

export const IntroDoors: React.FC<IntroDoorsProps> = ({ isOpen, onEnter }) => {
  const [hiddenAfterAnim, setHiddenAfterAnim] = useState(false);
  const [peekSeam, setPeekSeam] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const t = window.setTimeout(() => setHiddenAfterAnim(true), 1250);
      return () => clearTimeout(t);
    } else {
      setHiddenAfterAnim(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onEnter(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onEnter]);

  if (hiddenAfterAnim) return null;

  return (
    <div
      role="dialog"
      aria-modal={!isOpen}
      aria-label="Entrée du restaurant Site de Démo à Dakar"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
        isOpen ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Lumière chaude dorée derrière les portes lorsqu'elles s'ouvrent */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(242,220,156,0.28)_0%,rgba(10,9,6,0)_65%)] transition-opacity duration-1000 ${
          isOpen || peekSeam ? 'opacity-100' : 'opacity-30'
        }`}
      />

      {/* Double porte noire à moulures et poignées en laiton */}
      <div aria-hidden="true" className="absolute inset-0 flex">
        {/* Porte gauche */}
        <div
          className="relative h-full w-1/2 border-r border-[#c9a84c]/25 bg-[#090806] shadow-[20px_0_60px_rgba(0,0,0,0.9)] transition-transform duration-[1150ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{
            transform: isOpen
              ? 'translateX(-102%)'
              : peekSeam
              ? 'translateX(-0.6%)'
              : 'translateX(0%)',
          }}
        >
          {/* Moulures architecturales subtiles */}
          <div className="absolute inset-y-8 left-6 right-12 sm:left-12 sm:right-20 border border-[#efe6d0]/[0.05] pointer-events-none" />
          <div className="absolute inset-y-16 left-10 right-16 sm:left-16 sm:right-24 border border-[#c9a84c]/[0.07] pointer-events-none" />

          {/* Poignée de laiton sculptée gauche */}
          <svg
            viewBox="0 0 40 260"
            className="absolute right-2.5 sm:right-5 top-1/2 -translate-y-1/2 h-44 sm:h-60 w-7 sm:w-9 drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]"
          >
            <defs>
              <linearGradient id="demo-brass-left" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#6d5722" />
                <stop offset="0.34" stopColor="#f2dc9c" />
                <stop offset="0.62" stopColor="#c9a84c" />
                <stop offset="1" stopColor="#57451a" />
              </linearGradient>
            </defs>
            <path
              d="M30 9 C 6 72, 6 188, 30 251"
              fill="none"
              stroke="url(#demo-brass-left)"
              strokeLinecap="round"
              strokeWidth="5.5"
            />
            <circle cx="30" cy="9" r="5" fill="url(#demo-brass-left)" />
            <circle cx="30" cy="251" r="5" fill="url(#demo-brass-left)" />
          </svg>
        </div>

        {/* Porte droite */}
        <div
          className="relative h-full w-1/2 border-l border-[#c9a84c]/25 bg-[#090806] shadow-[-20px_0_60px_rgba(0,0,0,0.9)] transition-transform duration-[1150ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{
            transform: isOpen
              ? 'translateX(102%)'
              : peekSeam
              ? 'translateX(0.6%)'
              : 'translateX(0%)',
          }}
        >
          {/* Moulures architecturales subtiles */}
          <div className="absolute inset-y-8 right-6 left-12 sm:right-12 sm:left-20 border border-[#efe6d0]/[0.05] pointer-events-none" />
          <div className="absolute inset-y-16 right-10 left-16 sm:right-16 sm:left-24 border border-[#c9a84c]/[0.07] pointer-events-none" />

          {/* Poignée de laiton sculptée droite (symétrique) */}
          <svg
            viewBox="0 0 40 260"
            className="absolute left-2.5 sm:left-5 top-1/2 -translate-y-1/2 h-44 sm:h-60 w-7 sm:w-9 -scale-x-100 drop-shadow-[0_6px_18px_rgba(0,0,0,0.85)]"
          >
            <defs>
              <linearGradient id="demo-brass-right" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#6d5722" />
                <stop offset="0.34" stopColor="#f2dc9c" />
                <stop offset="0.62" stopColor="#c9a84c" />
                <stop offset="1" stopColor="#57451a" />
              </linearGradient>
            </defs>
            <path
              d="M30 9 C 6 72, 6 188, 30 251"
              fill="none"
              stroke="url(#demo-brass-right)"
              strokeLinecap="round"
              strokeWidth="5.5"
            />
            <circle cx="30" cy="9" r="5" fill="url(#demo-brass-right)" />
            <circle cx="30" cy="251" r="5" fill="url(#demo-brass-right)" />
          </svg>
        </div>

        {/* Filet lumineux doré central */}
        <span
          className={`pointer-events-none absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#f2dc9c]/75 to-transparent transition-all duration-700 ${
            isOpen ? 'opacity-0 scale-y-150' : peekSeam ? 'opacity-100 w-[4px] blur-[1px]' : 'opacity-45'
          }`}
        />
      </div>

      {/* Emblème central & boutons d'entrée */}
      <div
        onMouseEnter={() => setPeekSeam(true)}
        onMouseLeave={() => setPeekSeam(false)}
        className={`relative z-10 flex flex-col items-center px-6 py-10 text-center transition-all duration-700 ${
          isOpen ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
        }`}
      >
        <div className="rounded-3xl bg-[#0a0906]/85 px-8 py-9 sm:px-14 sm:py-12 border border-[#c9a84c]/25 shadow-[0_24px_80px_rgba(0,0,0,0.92)] backdrop-blur-md">
          <p className="mb-3 text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#c9a84c]">
            Bienvenue au Plateau
          </p>
          <BrandMark size="lg" showFlourish />
          <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#c4b9a2]">
            Cucina tipica &amp; table d’auteur · Dakar
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              data-cursor="Musique"
              onClick={() => onEnter(true)}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-[#c9a84c]/70 bg-[#c9a84c]/15 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#efe6d0] transition-all duration-300 hover:border-[#f2dc9c] hover:bg-[#c9a84c]/28 hover:text-[#f2dc9c] cursor-pointer"
            >
              <span
                aria-hidden="true"
                data-sound="on"
                className="inline-flex items-end gap-[3px] h-3.5"
              >
                <i className="sound-bar" />
                <i className="sound-bar" />
                <i className="sound-bar" />
                <i className="sound-bar" />
              </span>
              <span>Entrer en musique</span>
            </button>

            <button
              type="button"
              onClick={() => onEnter(false)}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#efe6d0]/15 bg-transparent px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#c4b9a2] transition-colors duration-300 hover:border-[#efe6d0]/40 hover:text-[#efe6d0] cursor-pointer"
            >
              Entrer sans le son
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
