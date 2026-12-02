import React from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface FooterInfosProps {
  onReplayDoors: () => void;
}

export const FooterInfos: React.FC<FooterInfosProps> = ({ onReplayDoors }) => {
  return (
    <footer
      id="infos"
      className="relative border-t border-[#efe6d0]/10 bg-[#070604] pt-24 pb-12 px-5 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Grille 3 colonnes : Adresse, Horaires, Contact */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-20 border-b border-[#efe6d0]/[0.08]">
          {/* Colonne 1 : Adresse à Dakar */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-[#c9a84c]">
              Adresse
            </h2>
            <address className="mt-5 not-italic font-display text-2xl sm:text-3xl font-light leading-snug text-[#efe6d0] space-y-1">
              <span className="block">28 avenue du Président</span>
              <span className="block">Léopold Sédar Senghor</span>
              <span className="block text-[#c4b9a2]">Plateau, Dakar · Sénégal</span>
            </address>

            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2.5 border-b border-[#c9a84c]/50 pb-1 text-xs uppercase tracking-[0.22em] text-[#efe6d0] hover:border-[#f2dc9c] hover:text-[#f2dc9c]"
            >
              <span>Itinéraire Google Maps</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Colonne 2 : Horaires */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-[#c9a84c]">
              Horaires
            </h2>
            <dl className="mt-5 space-y-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-[#8b7f68]">
                  Lundi au vendredi
                </dt>
                <dd className="mt-1 font-display text-2xl font-light text-[#efe6d0] space-y-0.5 tabular-nums">
                  <span className="block">12h00 à 15h00</span>
                  <span className="block">19h00 à 23h00</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-[#8b7f68]">
                  Samedi
                </dt>
                <dd className="mt-1 font-display text-2xl font-light text-[#efe6d0] tabular-nums">
                  19h00 à 23h30
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-[#8b7f68]">
                  Dimanche
                </dt>
                <dd className="mt-1 font-display italic text-xl text-[#c4b9a2]">
                  Fermé
                </dd>
              </div>
            </dl>
          </div>

          {/* Colonne 3 : Contact & Réseaux */}
          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-[#c9a84c]">
              Contact
            </h2>
            <div className="mt-5 space-y-3">
              <a
                href={`tel:${RESTAURANT_INFO.phoneRaw}`}
                data-cursor="Appeler"
                className="block font-display text-3xl sm:text-4xl font-light text-[#efe6d0] hover:text-[#f2dc9c] transition-colors tabular-nums"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="block text-sm text-[#c4b9a2] hover:text-[#efe6d0] transition-colors"
              >
                {RESTAURANT_INFO.email}
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap items-center gap-5 text-xs uppercase tracking-[0.2em] text-[#c4b9a2]">
              <li>
                <a
                  href={RESTAURANT_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f2dc9c] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f2dc9c] transition-colors"
                >
                  TikTok
                </a>
              </li>
              <li>
                <a
                  href={RESTAURANT_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f2dc9c] transition-colors"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Signature calligraphique monumentale en pied de page */}
        <div className="py-16 sm:py-24 text-center relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="h-40 w-96 rounded-full bg-[#c9a84c]/[0.08] blur-[90px]" />
          </div>

          <p className="font-script text-6xl sm:text-8xl md:text-[8.5rem] leading-none text-brass-shimmer select-none drop-shadow-[0_10px_35px_rgba(201,168,76,0.22)]">
            Site de Démo
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.34em] text-[#8b7f68]">
            Cucina tipica &amp; table d’auteur · Dakar
          </p>
        </div>

        {/* Mentions légales & bouton pour rejouer l'ouverture des portes */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#efe6d0]/[0.06] text-xs text-[#8b7f68]">
          <p>© 2026 {RESTAURANT_INFO.name} · Démonstration gastronomique</p>

          <button
            type="button"
            onClick={onReplayDoors}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#c4b9a2] hover:text-[#f2dc9c] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#c9a84c]" />
            <span>Revoir l’ouverture des portes</span>
          </button>

          <p className="uppercase tracking-[0.2em]">Plateau · Dakar · Sénégal</p>
        </div>
      </div>
    </footer>
  );
};
