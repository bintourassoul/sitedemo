import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Minus, Phone, Plus } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface DayOption {
  iso: string;
  weekdayShort: string;
  dayNumber: string;
  monthShort: string;
  fullLabel: string;
  isSunday: boolean;
  isSaturday: boolean;
  isToday: boolean;
}

const LUNCH_SLOTS = ['12:00', '12:30', '13:00', '13:30', '14:00', '14:30'];
const DINNER_SLOTS = ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
const OCCASIONS = [
  'Tête-à-tête',
  'Anniversaire',
  'Repas d’affaires',
  'Entre amis',
  'Sous la verrière',
];

function buildNext14Days(): DayOption[] {
  const days: DayOption[] = [];
  const base = new Date();
  base.setHours(12, 0, 0, 0);

  const fmtWeekday = new Intl.DateTimeFormat('fr-FR', { weekday: 'short' });
  const fmtMonth = new Intl.DateTimeFormat('fr-FR', { month: 'short' });
  const fmtFull = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  for (let i = 0; i < 14; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const dow = d.getDay();
    const iso = d.toISOString().split('T')[0];

    days.push({
      iso,
      weekdayShort: fmtWeekday.format(d).replace('.', ''),
      dayNumber: String(d.getDate()).padStart(2, '0'),
      monthShort: fmtMonth.format(d).replace('.', ''),
      fullLabel: fmtFull.format(d),
      isSunday: dow === 0,
      isSaturday: dow === 6,
      isToday: i === 0,
    });
  }

  return days;
}

export const ReservationSection: React.FC = () => {
  const calendarDays = useMemo(() => buildNext14Days(), []);
  const firstOpenDay = useMemo(
    () => calendarDays.find((d) => !d.isSunday) || calendarDays[0],
    [calendarDays]
  );

  const [selectedDayIso, setSelectedDayIso] = useState<string>(firstOpenDay.iso);
  const [service, setService] = useState<'dejeuner' | 'diner'>('diner');
  const [selectedSlot, setSelectedSlot] = useState<string>('20:30');
  const [covers, setCovers] = useState<number>(2);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('Tête-à-tête');
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [phone, setPhone] = useState<string>('+221 ');
  const [notes, setNotes] = useState<string>('');
  const [statusError, setStatusError] = useState<string>('');
  const [confirmedPayload, setConfirmedPayload] = useState<{
    message: string;
    waUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const selectedDay =
    calendarDays.find((d) => d.iso === selectedDayIso) || firstOpenDay;

  // Le samedi, seul le service du soir est ouvert
  const effectiveService = selectedDay.isSaturday ? 'diner' : service;
  const availableSlots = effectiveService === 'dejeuner' ? LUNCH_SLOTS : DINNER_SLOTS;

  const handleSelectDay = (day: DayOption) => {
    if (day.isSunday) return;
    setSelectedDayIso(day.iso);
    if (day.isSaturday && service === 'dejeuner') {
      setService('diner');
      setSelectedSlot('20:30');
    }
    setStatusError('');
  };

  const handleSelectService = (nextService: 'dejeuner' | 'diner') => {
    if (selectedDay.isSaturday && nextService === 'dejeuner') return;
    setService(nextService);
    const nextSlots = nextService === 'dejeuner' ? LUNCH_SLOTS : DINNER_SLOTS;
    if (!nextSlots.includes(selectedSlot)) {
      setSelectedSlot(nextService === 'dejeuner' ? '13:00' : '20:30');
    }
  };

  const formattedSummary = `${
    selectedDay.fullLabel.charAt(0).toUpperCase() + selectedDay.fullLabel.slice(1)
  } · ${effectiveService === 'dejeuner' ? 'Déjeuner' : 'Dîner'} à ${selectedSlot} · ${covers} ${
    covers > 1 ? 'couverts' : 'couvert'
  }${selectedOccasion ? ` · ${selectedOccasion}` : ''}`;

  const isReady =
    Boolean(selectedDay && !selectedDay.isSunday) &&
    Boolean(selectedSlot) &&
    firstName.trim().length >= 2 &&
    phone.replace(/\s+/g, '').length >= 7;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) {
      setStatusError('Veuillez indiquer votre prénom pour la réservation.');
      return;
    }
    if (phone.replace(/\s+/g, '').length < 7) {
      setStatusError('Veuillez indiquer un numéro de téléphone joignable.');
      return;
    }

    setStatusError('');
    const guestFullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');
    const lines = [
      `Bonjour *${RESTAURANT_INFO.name}* (Dakar),`,
      `Je souhaite réserver une table :`,
      `• Jour : ${selectedDay.fullLabel}`,
      `• Service : ${effectiveService === 'dejeuner' ? 'Déjeuner' : 'Dîner'} à ${selectedSlot}`,
      `• Convives : ${covers} ${covers > 1 ? 'personnes' : 'personne'}`,
      selectedOccasion ? `• Occasion : ${selectedOccasion}` : '',
      `• Au nom de : ${guestFullName}`,
      `• Téléphone : ${phone.trim()}`,
      notes.trim() ? `• Note : ${notes.trim()}` : '',
      `Merci de me confirmer la disponibilité.`,
    ].filter(Boolean);

    const message = lines.join('\n');
    const waUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setConfirmedPayload({ message, waUrl });
  };

  const handleCopyMessage = async () => {
    if (!confirmedPayload) return;
    try {
      await navigator.clipboard.writeText(confirmedPayload.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <section
      id="reservation"
      className="relative border-t border-[#efe6d0]/[0.08] bg-[#0e0c08] py-24 sm:py-32 px-5 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Colonne gauche : présentation & horaires */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="text-xs uppercase tracking-[0.28em] text-[#c9a84c]">
            Réservation
          </p>
          <h2 className="mt-4 font-display text-5xl sm:text-6xl font-light leading-[1.05] text-[#efe6d0]">
            Votre table vous{' '}
            <em className="italic font-normal text-[#f2dc9c]">attend</em>.
          </h2>
          <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#c4b9a2]">
            Choisissez le jour, l’heure et le nombre de convives. Votre demande est
            préparée instantanément pour WhatsApp et la maison vous confirme votre table
            au Plateau.
          </p>

          <dl className="mt-9 divide-y divide-[#efe6d0]/10 border-y border-[#efe6d0]/10">
            {RESTAURANT_INFO.hours.map((h) => (
              <div
                key={h.days}
                className="flex items-center justify-between py-4 text-sm"
              >
                <dt className="text-[#c4b9a2]">{h.days}</dt>
                <dd className="font-medium text-[#efe6d0] tabular-nums">{h.schedule}</dd>
              </div>
            ))}
          </dl>

          <a
            href={`tel:${RESTAURANT_INFO.phoneRaw}`}
            data-cursor="Appeler"
            className="group mt-8 inline-flex items-center gap-4 rounded-2xl border border-[#c9a84c]/30 bg-[#15120c] px-5 py-4 transition-all hover:border-[#f2dc9c]/70"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#f2dc9c]">
              <Phone className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#8b7f68]">
                Ou par téléphone direct
              </span>
              <strong className="mt-0.5 block text-base font-medium tracking-wide text-[#efe6d0] group-hover:text-[#f2dc9c] tabular-nums">
                {RESTAURANT_INFO.phoneDisplay}
              </strong>
            </span>
          </a>
        </div>

        {/* Colonne droite : Console interactive en 4 étapes */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-3xl border border-[#c9a84c]/25 bg-[#13100b] p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.75)] space-y-10"
        >
          {/* ÉTAPE 01 : LE JOUR */}
          <fieldset>
            <legend className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-[#efe6d0]">
              <span className="text-[#c9a84c]">01</span>
              <span>Le jour</span>
            </legend>

            <div className="mt-4 grid grid-cols-4 sm:grid-cols-7 gap-2">
              {calendarDays.map((day) => {
                const isSelected = day.iso === selectedDay.iso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    disabled={day.isSunday}
                    onClick={() => handleSelectDay(day)}
                    className={`flex flex-col items-center justify-center rounded-2xl py-3 px-2 border transition-all tabular-nums ${
                      day.isSunday
                        ? 'border-[#efe6d0]/[0.05] bg-[#0c0a07] text-[#8b7f68]/45 cursor-not-allowed'
                        : isSelected
                        ? 'border-[#f2dc9c] bg-[#c9a84c]/22 text-[#efe6d0] shadow-[0_8px_24px_rgba(201,168,76,0.18)] cursor-pointer'
                        : 'border-[#efe6d0]/10 bg-[#18140e] text-[#c4b9a2] hover:border-[#c9a84c]/45 hover:text-[#efe6d0] cursor-pointer'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-[0.16em]">
                      {day.isToday ? 'Auj.' : day.weekdayShort}
                    </span>
                    <span className="mt-1 font-display text-2xl font-medium">
                      {day.dayNumber}
                    </span>
                    <span className="text-[10px] text-[#8b7f68]">
                      {day.isSunday ? 'Fermé' : day.monthShort}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* ÉTAPE 02 : L'HEURE */}
          <fieldset>
            <legend className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-[#efe6d0]">
              <span className="text-[#c9a84c]">02</span>
              <span>L’heure</span>
            </legend>

            <div role="group" aria-label="Choix du service" className="mt-4 inline-flex rounded-full border border-[#efe6d0]/12 bg-[#0b0906] p-1">
              <button
                type="button"
                disabled={selectedDay.isSaturday}
                aria-pressed={effectiveService === 'dejeuner'}
                onClick={() => handleSelectService('dejeuner')}
                className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.18em] transition-all ${
                  selectedDay.isSaturday
                    ? 'text-[#8b7f68]/40 cursor-not-allowed'
                    : effectiveService === 'dejeuner'
                    ? 'bg-[#c9a84c] text-[#0a0906] font-semibold cursor-pointer'
                    : 'text-[#c4b9a2] hover:text-[#efe6d0] cursor-pointer'
                }`}
              >
                Déjeuner {selectedDay.isSaturday ? '(Fermé sam.)' : ''}
              </button>
              <button
                type="button"
                aria-pressed={effectiveService === 'diner'}
                onClick={() => handleSelectService('diner')}
                className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.18em] transition-all cursor-pointer ${
                  effectiveService === 'diner'
                    ? 'bg-[#c9a84c] text-[#0a0906] font-semibold'
                    : 'text-[#c4b9a2] hover:text-[#efe6d0]'
                }`}
              >
                Dîner
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {availableSlots.map((slot) => {
                const active = slot === selectedSlot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-medium tracking-[0.14em] tabular-nums border transition-all cursor-pointer ${
                      active
                        ? 'border-[#f2dc9c] bg-[#c9a84c]/22 text-[#f2dc9c]'
                        : 'border-[#efe6d0]/10 bg-[#18140e] text-[#c4b9a2] hover:border-[#c9a84c]/45 hover:text-[#efe6d0]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* ÉTAPE 03 : LES CONVIVES */}
          <fieldset>
            <legend className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-[#efe6d0]">
              <span className="text-[#c9a84c]">03</span>
              <span>Les convives</span>
            </legend>

            <div className="mt-4 flex flex-wrap items-center gap-6">
              <div className="inline-flex items-center gap-4 rounded-2xl border border-[#efe6d0]/12 bg-[#0c0a07] px-4 py-2.5">
                <button
                  type="button"
                  aria-label="Un convive de moins"
                  onClick={() => setCovers((c) => Math.max(1, c - 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efe6d0]/15 text-[#efe6d0] hover:border-[#c9a84c] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <output aria-live="polite" className="min-w-24 text-center">
                  <strong className="font-display text-3xl font-medium text-[#f2dc9c] tabular-nums">
                    {covers}
                  </strong>
                  <span className="ml-2 text-xs uppercase tracking-[0.16em] text-[#c4b9a2]">
                    {covers > 1 ? 'couverts' : 'couvert'}
                  </span>
                </output>
                <button
                  type="button"
                  aria-label="Un convive de plus"
                  onClick={() => setCovers((c) => Math.min(16, c + 1))}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efe6d0]/15 text-[#efe6d0] hover:border-[#c9a84c] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {OCCASIONS.map((occ) => {
                const pressed = selectedOccasion === occ;
                return (
                  <button
                    key={occ}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setSelectedOccasion(pressed ? '' : occ)}
                    className={`rounded-full px-4 py-2 text-xs transition-all cursor-pointer border ${
                      pressed
                        ? 'border-[#c9a84c] bg-[#c9a84c]/18 text-[#f2dc9c]'
                        : 'border-[#efe6d0]/10 bg-transparent text-[#c4b9a2] hover:border-[#efe6d0]/30 hover:text-[#efe6d0]'
                    }`}
                  >
                    {occ}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* ÉTAPE 04 : VOS COORDONNÉES */}
          <fieldset>
            <legend className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-[#efe6d0]">
              <span className="text-[#c9a84c]">04</span>
              <span>Vos coordonnées</span>
            </legend>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#c4b9a2]">
                  Prénom *
                </span>
                <input
                  type="text"
                  name="fname"
                  required
                  autoComplete="given-name"
                  placeholder="Ex. Aminata"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#efe6d0]/15 bg-[#0b0906] px-4 py-3 text-sm text-[#efe6d0] placeholder:text-[#8b7f68]/55 focus:border-[#c9a84c] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#c4b9a2]">
                  Nom
                </span>
                <input
                  type="text"
                  name="lname"
                  autoComplete="family-name"
                  placeholder="Ex. Ndiaye"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#efe6d0]/15 bg-[#0b0906] px-4 py-3 text-sm text-[#efe6d0] placeholder:text-[#8b7f68]/55 focus:border-[#c9a84c] focus:outline-none"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#c4b9a2]">
                  Téléphone WhatsApp *
                </span>
                <input
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+221 77 000 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#efe6d0]/15 bg-[#0b0906] px-4 py-3 text-sm text-[#efe6d0] placeholder:text-[#8b7f68]/55 focus:border-[#c9a84c] focus:outline-none tabular-nums"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#c4b9a2]">
                  Précision ou allergie (optionnel)
                </span>
                <input
                  type="text"
                  name="notes"
                  placeholder="Table calme, chaise haute, intolérance alimentaire…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#efe6d0]/15 bg-[#0b0906] px-4 py-3 text-sm text-[#efe6d0] placeholder:text-[#8b7f68]/55 focus:border-[#c9a84c] focus:outline-none"
                />
              </label>
            </div>
          </fieldset>

          {/* Récapitulatif & Envoi WhatsApp */}
          <div className="rounded-2xl border border-[#c9a84c]/25 bg-[#0b0906] p-5 space-y-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#c9a84c]">
                Votre réservation chez {RESTAURANT_INFO.name}
              </p>
              <p className="mt-1 font-display text-xl sm:text-2xl text-[#efe6d0]">
                {formattedSummary}
              </p>
            </div>

            {statusError && (
              <p role="alert" className="text-xs text-amber-300">
                {statusError}
              </p>
            )}

            <button
              type="submit"
              data-cursor="Envoyer"
              className={`w-full inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer ${
                isReady
                  ? 'bg-[#c9a84c] text-[#0a0906] hover:bg-[#f2dc9c] shadow-[0_12px_36px_rgba(201,168,76,0.28)]'
                  : 'bg-[#c9a84c]/80 text-[#0a0906] hover:bg-[#c9a84c]'
              }`}
            >
              <svg aria-hidden="true" height="18" viewBox="0 0 24 24" width="18">
                <path
                  d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"
                  fill="currentColor"
                />
              </svg>
              <span>Envoyer via WhatsApp</span>
            </button>

            <p className="text-center text-[11px] text-[#8b7f68]">
              {isReady
                ? 'Prêt à envoyer · Confirmation rapide par l’équipe du Plateau'
                : 'Complétez votre prénom et votre téléphone pour envoyer la demande'}
            </p>
          </div>

          {/* Panneau de confirmation immédiate (idéal pour tester le Site de Démo) */}
          {confirmedPayload && (
            <div
              role="status"
              className="rounded-2xl border border-emerald-400/35 bg-emerald-950/25 p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-300">
                    <Check className="h-3.5 w-3.5" />
                    Demande prête · Site de Démo Dakar
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-[#efe6d0]">
                    Votre message de réservation est prêt
                  </h3>
                </div>
              </div>

              <pre className="whitespace-pre-wrap rounded-xl bg-[#0a0906]/90 p-4 font-sans-ui text-xs leading-relaxed text-[#c4b9a2] border border-[#efe6d0]/10">
                {confirmedPayload.message}
              </pre>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={confirmedPayload.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#07130b] hover:brightness-110"
                >
                  <span>Ouvrir WhatsApp maintenant</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 rounded-full border border-[#efe6d0]/20 px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#efe6d0] hover:border-[#c9a84c] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copié</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#c9a84c]" />
                      <span>Copier le texte</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
