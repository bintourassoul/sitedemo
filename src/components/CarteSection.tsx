import React, { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MENU_CATEGORIES, DishItem } from '../data/restaurantData';

export const CarteSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(MENU_CATEGORIES[0].id);
  const [onlySignatures, setOnlySignatures] = useState<boolean>(false);
  const [highlightedDish, setHighlightedDish] = useState<DishItem | null>(null);

  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeTabId) || MENU_CATEGORIES[0];

  const handleKeyDownTab = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = MENU_CATEGORIES[(idx + 1) % MENU_CATEGORIES.length];
      setActiveTabId(next.id);
      setHighlightedDish(null);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev =
        MENU_CATEGORIES[(idx - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length];
      setActiveTabId(prev.id);
      setHighlightedDish(null);
    }
  };

  return (
    <section
      id="carte"
      className="relative border-t border-[#efe6d0]/[0.08] bg-[#0d0b08] py-24 sm:py-32 px-5 sm:px-10 lg:px-16"
    >
      {/* Halo décoratif subtil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-96 w-[44rem] max-w-full rounded-full bg-[#c9a84c]/[0.04] blur-[120px]"
      />

      <div className="mx-auto max-w-7xl relative">
        {/* En-tête éditorial */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#efe6d0]/10">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.28em] text-[#c9a84c]">
              Gastronomie · Dakar
            </p>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-[#efe6d0]">
              La <em className="italic font-normal text-[#f2dc9c]">carte</em>
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#c4b9a2]">
              Une cuisine italienne et méditerranéenne authentique, des pâtes fraîches
              façonnées chaque matin aux produits d’exception de l’Atlantique. Les prix sont
              indiqués en francs CFA.
            </p>
          </div>

          {/* Filtre optionnel Signatures */}
          <div className="flex items-center gap-2 self-start md:self-end">
            <button
              type="button"
              onClick={() => setOnlySignatures(false)}
              className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition-all cursor-pointer ${
                !onlySignatures
                  ? 'bg-[#efe6d0]/12 text-[#efe6d0] border border-[#c9a84c]/50'
                  : 'text-[#8b7f68] hover:text-[#c4b9a2] border border-transparent'
              }`}
            >
              Toute la carte
            </button>
            <button
              type="button"
              onClick={() => setOnlySignatures(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition-all cursor-pointer ${
                onlySignatures
                  ? 'bg-[#c9a84c]/20 text-[#f2dc9c] border border-[#c9a84c]/70'
                  : 'text-[#8b7f68] hover:text-[#c4b9a2] border border-[#efe6d0]/10'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#c9a84c]" />
              Signatures
            </button>
          </div>
        </header>

        {/* Barre d'onglets numérotés 01 -> 06 */}
        <div
          role="tablist"
          aria-label="Catégories de la carte"
          className="mt-8 flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-3 border-b border-[#efe6d0]/[0.08]"
        >
          {MENU_CATEGORIES.map((cat, idx) => {
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                id={`carte-tab-${cat.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`carte-panel-${cat.id}`}
                tabIndex={isSelected ? 0 : -1}
                onKeyDown={(e) => handleKeyDownTab(e, idx)}
                onClick={() => {
                  setActiveTabId(cat.id);
                  setHighlightedDish(null);
                }}
                className={`group relative flex shrink-0 items-baseline gap-2.5 rounded-full px-4 sm:px-6 py-3 text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-[#c9a84c]/16 border border-[#c9a84c]/65 text-[#efe6d0] shadow-[0_8px_28px_rgba(201,168,76,0.12)]'
                    : 'bg-[#15120c]/60 border border-[#efe6d0]/[0.07] text-[#c4b9a2] hover:border-[#c9a84c]/35 hover:text-[#efe6d0]'
                }`}
              >
                <span
                  className={`text-[10px] font-medium tracking-[0.2em] ${
                    isSelected ? 'text-[#f2dc9c]' : 'text-[#8b7f68]'
                  }`}
                >
                  {cat.num}
                </span>
                <span className="font-display text-xl sm:text-2xl tracking-wide">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Corps en 2 colonnes : Scène circulaire sticky à gauche + Assiettes à droite */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Assiette tournante sticky */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center">
            <div className="relative flex items-center justify-center w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96">
              {/* Anneaux de laiton décoratifs */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#c9a84c]/25 scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-3 rounded-full border border-dashed border-[#efe6d0]/12"
              />

              {/* Images des 6 catégories superposées pour une transition soyeuse */}
              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#c9a84c]/40 bg-[#080705] shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(201,168,76,0.1)]">
                {MENU_CATEGORIES.map((cat) => {
                  const active = cat.id === activeCategory.id;
                  return (
                    <img
                      key={cat.id}
                      src={cat.plateImage}
                      alt={active ? cat.plateCaption : ''}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                        cat.spinPlate ? 'animate-plate-spin' : ''
                      } ${
                        active ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
                      }`}
                    />
                  );
                })}
                {/* Vignette interne circulaire pour fondre les bords */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_36px_rgba(10,9,6,0.8)]"
                />
              </div>
            </div>

            {/* Légende dynamique sous l'assiette */}
            <div className="mt-7 max-w-sm text-center">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#c9a84c]">
                {highlightedDish ? 'Sélection en regard' : `${activeCategory.num} · ${activeCategory.label}`}
              </p>
              <p className="mt-2 font-display italic text-xl sm:text-2xl text-[#efe6d0]">
                {highlightedDish ? highlightedDish.name : activeCategory.plateCaption}
              </p>
              {highlightedDish?.description && (
                <p className="mt-1.5 text-xs leading-relaxed text-[#c4b9a2]">
                  {highlightedDish.description}
                </p>
              )}
              {highlightedDish && (
                <p className="mt-2 text-xs font-medium tracking-[0.16em] text-[#f2dc9c] tabular-nums">
                  {highlightedDish.price}
                </p>
              )}
            </div>
          </aside>

          {/* Panneau de la catégorie active */}
          <div
            id={`carte-panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`carte-tab-${activeCategory.id}`}
            className="lg:col-span-7 space-y-12"
          >
            {activeCategory.sections.map((sec) => {
              const visibleItems = onlySignatures
                ? sec.items.filter((item) => item.signature)
                : sec.items;

              if (visibleItems.length === 0) return null;

              return (
                <div key={sec.title} className="space-y-6">
                  {sec.lead && (
                    <p className="font-display italic text-lg text-[#c4b9a2]">
                      {sec.lead}
                    </p>
                  )}
                  <h3 className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.26em] text-[#c9a84c]">
                    <span>{sec.title}</span>
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-[#c9a84c]/35 to-transparent" />
                  </h3>

                  <ul className="space-y-5">
                    {visibleItems.map((dish) => (
                      <li
                        key={dish.name}
                        onMouseEnter={() => setHighlightedDish(dish)}
                        onClick={() => setHighlightedDish(dish)}
                        className="group rounded-2xl px-3 py-2.5 -mx-3 transition-colors duration-200 hover:bg-[#efe6d0]/[0.03] cursor-pointer"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-xl sm:text-2xl font-normal text-[#efe6d0] group-hover:text-[#f2dc9c] transition-colors">
                            {dish.name}
                            {dish.signature && (
                              <span className="ml-2.5 inline-block align-middle rounded-full border border-[#c9a84c]/55 bg-[#c9a84c]/12 px-2.5 py-0.5 font-sans-ui text-[9px] font-medium uppercase tracking-[0.2em] text-[#f2dc9c]">
                                Signature
                              </span>
                            )}
                          </span>

                          <span aria-hidden="true" className="dish-dots" />

                          <span className="shrink-0 font-sans-ui text-sm sm:text-[15px] font-medium tracking-wide text-[#efe6d0] tabular-nums">
                            {dish.price}
                          </span>
                        </div>

                        {dish.description && (
                          <p className="mt-1.5 max-w-xl text-xs sm:text-sm leading-relaxed text-[#c4b9a2]/85">
                            {dish.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bandeau d'invitation à la réservation en bas de carte */}
        <a
          href="#reservation"
          data-cursor="Réserver"
          className="group mt-20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#c9a84c]/35 bg-gradient-to-r from-[#16130d] via-[#1b160e] to-[#13100b] px-7 py-7 sm:px-10 sm:py-8 transition-all duration-300 hover:border-[#f2dc9c]/75 hover:shadow-[0_20px_60px_rgba(201,168,76,0.14)]"
        >
          <div>
            <span className="block text-xs uppercase tracking-[0.24em] text-[#c9a84c]">
              Une envie se précise ?
            </span>
            <span className="mt-1 block font-display text-3xl sm:text-4xl font-light text-[#efe6d0] group-hover:text-[#f2dc9c] transition-colors">
              Réserver une table au Plateau
            </span>
          </div>

          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#c9a84c]/50 bg-[#c9a84c]/15 text-[#f2dc9c] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:bg-[#c9a84c] group-hover:text-[#0a0906]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </a>
      </div>
    </section>
  );
};
