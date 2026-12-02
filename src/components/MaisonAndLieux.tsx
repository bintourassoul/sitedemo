import React, { useState } from 'react';
import { LIEUX_DATA } from '../data/restaurantData';

export const MaisonAndLieux: React.FC = () => {
  const [activeLieu, setActiveLieu] = useState<number>(0);

  return (
    <>
      {/* SECTION LA MAISON (#histoire) */}
      <section
        id="histoire"
        className="relative border-t border-[#efe6d0]/[0.07] bg-[#0a0906] py-24 sm:py-32 px-5 sm:px-10 lg:px-16 overflow-hidden"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#c9a84c]">
              La maison
            </p>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl md:text-7xl font-light leading-[1.06] text-[#efe6d0]">
              Un havre de paix au cœur du{' '}
              <em className="italic font-normal text-[#f2dc9c]">Plateau</em>.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Duo photographique asymétrique */}
            <div className="lg:col-span-6 relative grid grid-cols-12 items-end gap-4 sm:gap-6">
              <figure className="col-span-7 overflow-hidden rounded-3xl border border-[#efe6d0]/10 bg-[#14110c] shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
                <img
                  src="https://images.pexels.com/photos/37963106/pexels-photo-37963106.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
                  alt="Service à l'assiette en salle chez Site de Démo à Dakar"
                  loading="lazy"
                  className="aspect-[2/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </figure>

              <figure className="col-span-5 -mt-12 sm:mb-10 overflow-hidden rounded-3xl border border-[#c9a84c]/30 bg-[#14110c] shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                <img
                  src="https://images.pexels.com/photos/33312338/pexels-photo-33312338.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
                  alt="Table dressée à la lueur des bougies dans un cadre intimiste"
                  loading="lazy"
                  className="aspect-[2/3] w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </figure>
            </div>

            {/* Récit éditorial & citation */}
            <div className="lg:col-span-6 space-y-6 text-base sm:text-lg leading-relaxed text-[#c4b9a2]">
              <p>
                Niché au 28 avenue Léopold Sédar Senghor,{' '}
                <strong className="font-medium text-[#efe6d0]">Site de Démo</strong> vous
                accueille dans un cadre intimiste et feutré, loin de l’effervescence
                dakaroise. Un lieu pensé pour la discrétion, la sérénité et le plaisir des
                sens.
              </p>

              <p>
                Notre cuisine d’inspiration italienne — la <em>cucina tipica</em> — est
                préparée chaque jour avec des ingrédients rigoureusement choisis : de nos
                pâtes fraîches pétries sur place aux produits nobles comme la truffe noire,
                le bœuf Black Angus et la pêche fine des côtes du Sénégal.
              </p>

              <blockquote className="mt-8 rounded-2xl border-l-2 border-[#c9a84c] bg-[#14110b]/80 px-6 py-6 sm:px-8">
                <p className="font-display italic text-2xl sm:text-3xl font-light leading-snug text-[#efe6d0]">
                  « Chaque assiette est une rencontre entre l’âme de l’Italie et l’élégance
                  de Dakar. »
                </p>
                <cite className="mt-3 block not-italic text-xs uppercase tracking-[0.24em] text-[#c9a84c]">
                  L’esprit Site de Démo
                </cite>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION QUATRE LIEUX, UNE SEULE SOIRÉE (#lieux) */}
      <section
        id="lieux"
        className="relative border-t border-[#efe6d0]/[0.07] bg-[#0e0c08] py-24 sm:py-32 px-5 sm:px-10 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          {/* En-tête + compteur chiffres romains I II III IV / IV */}
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#c9a84c]">
                Architecture &amp; atmosphères
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#efe6d0]">
                Quatre lieux, une seule{' '}
                <em className="italic font-normal text-[#f2dc9c]">soirée</em>.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Choisir un espace du restaurant"
              className="flex items-center gap-2 self-start sm:self-end"
            >
              {LIEUX_DATA.map((lieu, idx) => {
                const selected = idx === activeLieu;
                return (
                  <button
                    key={lieu.roman}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveLieu(idx)}
                    className={`h-10 min-w-10 px-3 rounded-full font-display text-lg transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#c9a84c] text-[#0a0906] font-semibold shadow-[0_6px_20px_rgba(201,168,76,0.3)]'
                        : 'border border-[#efe6d0]/15 text-[#c4b9a2] hover:border-[#c9a84c]/50 hover:text-[#efe6d0]'
                    }`}
                  >
                    {lieu.roman}
                  </button>
                );
              })}
              <span className="ml-2 font-display italic text-lg text-[#8b7f68]">
                / IV
              </span>
            </div>
          </header>

          {/* Grand cadre mis en avant + grille interactive des 4 espaces */}
          <div className="relative overflow-hidden rounded-3xl border border-[#c9a84c]/25 bg-[#090806] shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden">
              {LIEUX_DATA.map((lieu, idx) => (
                <img
                  key={lieu.roman}
                  src={lieu.image}
                  alt={lieu.alt}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    idx === activeLieu ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0906] via-[#0a0906]/35 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="inline-block font-display text-2xl sm:text-3xl text-[#f2dc9c]">
                    {LIEUX_DATA[activeLieu].roman}
                  </span>
                  <h3 className="mt-1 font-display text-3xl sm:text-5xl font-light text-[#efe6d0]">
                    {LIEUX_DATA[activeLieu].name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#efe6d0]/85">
                    {LIEUX_DATA[activeLieu].description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Vignettes des 4 espaces pour navigation directe d'un coup d'œil */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LIEUX_DATA.map((lieu, idx) => {
              const isCurrent = idx === activeLieu;
              return (
                <button
                  key={lieu.name}
                  type="button"
                  onClick={() => setActiveLieu(idx)}
                  data-cursor="Découvrir"
                  className={`group text-left rounded-2xl p-5 transition-all duration-300 cursor-pointer border ${
                    isCurrent
                      ? 'bg-[#18140d] border-[#c9a84c]/65 shadow-[0_12px_36px_rgba(0,0,0,0.5)]'
                      : 'bg-[#120f0a]/70 border-[#efe6d0]/[0.07] hover:border-[#c9a84c]/35'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl text-[#c9a84c]">{lieu.roman}</span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isCurrent ? 'bg-[#f2dc9c]' : 'bg-[#efe6d0]/20 group-hover:bg-[#c9a84c]/60'
                      }`}
                    />
                  </div>
                  <h4 className="mt-2 font-display text-2xl text-[#efe6d0] group-hover:text-[#f2dc9c] transition-colors">
                    {lieu.name}
                  </h4>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#c4b9a2]">
                    {lieu.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
