import React, { useEffect, useState } from 'react';
import { X, Phone, MessageCircle, MapPin } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface NavbarProps {
  soundOn: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ soundOn, onToggleSound }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navItems = [
    { label: 'La carte', href: '#carte' },
    { label: 'La maison', href: '#histoire' },
    { label: 'Les lieux', href: '#lieux' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Infos', href: '#infos' },
  ];

  const drawerItems = [
    { num: '01', label: 'La carte', href: '#carte' },
    { num: '02', label: 'La maison', href: '#histoire' },
    { num: '03', label: 'Les lieux', href: '#lieux' },
    { num: '04', label: 'La galleria', href: '#galerie' },
    { num: '05', label: 'Réserver', href: '#reservation' },
    { num: '06', label: 'Infos & Accès', href: '#infos' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? 'bg-[#0a0906]/82 backdrop-blur-xl border-b border-[#efe6d0]/[0.08] py-3'
            : 'bg-gradient-to-b from-[#0a0906]/85 via-[#0a0906]/35 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Logo script retour au seuil */}
          <a
            href="#seuil"
            aria-label="Site de Démo, retour à l'entrée"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5 group"
          >
            <BrandMark size="sm" />
            <span className="hidden xl:inline-block rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/10 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.22em] text-[#f2dc9c]">
              Dakar
            </span>
          </a>

          {/* Navigation principale sur grand écran */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-8"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-xs uppercase tracking-[0.2em] text-[#c4b9a2] transition-colors duration-300 hover:text-[#efe6d0] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#c9a84c] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions à droite : Son, Menu, Réserver */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={onToggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? 'Couper la musique d’ambiance' : 'Lancer la musique d’ambiance'}
              data-cursor="Musique"
              className="inline-flex items-center gap-2 rounded-full border border-[#efe6d0]/12 bg-[#14110b]/70 px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-[#c4b9a2] transition-colors hover:border-[#c9a84c]/50 hover:text-[#efe6d0] cursor-pointer"
            >
              <span
                aria-hidden="true"
                data-sound={soundOn ? 'on' : 'off'}
                className="inline-flex items-end gap-[2.5px] h-3.5"
              >
                <i className="sound-bar" />
                <i className="sound-bar" />
                <i className="sound-bar" />
                <i className="sound-bar" />
              </span>
              <span className="hidden sm:inline">Son</span>
            </button>

            <button
              type="button"
              aria-controls="site-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-[#efe6d0]/15 bg-[#14110b]/70 px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] text-[#efe6d0] transition-colors hover:border-[#c9a84c]/60 cursor-pointer"
            >
              {menuOpen ? (
                <X className="h-3.5 w-3.5 text-[#c9a84c]" />
              ) : (
                <span aria-hidden="true" className="flex flex-col gap-[3.5px] w-3.5">
                  <span className="h-[1.2px] w-full bg-[#efe6d0]" />
                  <span className="h-[1.2px] w-2.5 bg-[#c9a84c]" />
                </span>
              )}
              <span>Menu</span>
            </button>

            <a
              href="#reservation"
              data-cursor="Réserver"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-[#c9a84c]/75 bg-[#c9a84c]/18 px-4 sm:px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f2dc9c] transition-all duration-300 hover:bg-[#c9a84c] hover:text-[#0a0906]"
            >
              Réserver
            </a>
          </div>
        </div>
      </header>

      {/* Menu plein écran éditorial */}
      <div
        id="site-menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#0a0906]/97 backdrop-blur-2xl px-6 pt-28 pb-10 sm:px-14 transition-all duration-500 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center">
          <nav aria-label="Menu plein écran" className="grid gap-3 sm:gap-4">
            {drawerItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline gap-5 border-b border-[#efe6d0]/[0.07] pb-3 sm:pb-4 transition-colors hover:border-[#c9a84c]/45"
              >
                <span className="font-sans-ui text-xs tracking-[0.22em] text-[#c9a84c]">
                  {item.num}
                </span>
                <span className="font-display text-3xl sm:text-5xl font-light text-[#efe6d0] transition-all duration-300 group-hover:translate-x-3 group-hover:italic group-hover:text-[#f2dc9c]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6 border-t border-[#efe6d0]/10">
          <ul className="flex flex-wrap items-center gap-3">
            <li>
              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#efe6d0]/15 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#efe6d0] hover:border-[#c9a84c] hover:text-[#f2dc9c]"
              >
                <Phone className="h-3.5 w-3.5 text-[#c9a84c]" />
                Appeler
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#efe6d0]/15 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#efe6d0] hover:border-[#c9a84c] hover:text-[#f2dc9c]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#c9a84c]" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#efe6d0]/15 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#efe6d0] hover:border-[#c9a84c] hover:text-[#f2dc9c]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#c9a84c]" />
                Itinéraire
              </a>
            </li>
          </ul>

          <div className="text-xs text-[#c4b9a2] space-y-1 sm:text-right">
            <p className="text-[#efe6d0]">
              {RESTAURANT_INFO.streetAddress}, {RESTAURANT_INFO.district}
            </p>
            <p className="uppercase tracking-[0.18em] text-[#8b7f68]">
              Du lundi au samedi · Déjeuner &amp; Dîner
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
