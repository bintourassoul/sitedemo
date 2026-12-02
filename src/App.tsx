import { useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { IntroDoors } from './components/IntroDoors';
import { Navbar } from './components/Navbar';
import { ScrollJourney } from './components/ScrollJourney';
import { CarteSection } from './components/CarteSection';
import { MaisonAndLieux } from './components/MaisonAndLieux';
import { GalleriaSection } from './components/GalleriaSection';
import { ReservationSection } from './components/ReservationSection';
import { FooterInfos } from './components/FooterInfos';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const [doorsOpen, setDoorsOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return true;
    }
    return false;
  });

  const [soundOn, setSoundOn] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const handleEnterRestaurant = (withSound: boolean) => {
    setDoorsOpen(true);
    if (withSound) {
      ambientAudio.start();
      setSoundOn(true);
    } else {
      ambientAudio.stop();
      setSoundOn(false);
    }
  };

  const handleToggleSound = () => {
    const nextState = ambientAudio.toggle();
    setSoundOn(nextState);
  };

  const handleReplayDoors = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setDoorsOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0906] text-[#efe6d0] relative">
      {/* Curseur anneau magnétique sur ordinateur */}
      <CustomCursor />

      {/* Double porte d'entrée à poignées de laiton */}
      <IntroDoors isOpen={doorsOpen} onEnter={handleEnterRestaurant} />

      {/* Navigation fixe & menu plein écran */}
      <Navbar soundOn={soundOn} onToggleSound={handleToggleSound} />

      {/* Contenu principal */}
      <main>
        {/* Parcours immersif en 5 scènes au défilement */}
        <ScrollJourney />

        {/* La Carte gastronomique en Francs CFA */}
        <CarteSection />

        {/* La Maison (Plateau, Dakar) & Les Quatre Lieux */}
        <MaisonAndLieux />

        {/* La Galleria horizontale glissable + Lightbox */}
        <GalleriaSection />

        {/* Console de réservation en 4 étapes vers WhatsApp */}
        <ReservationSection />
      </main>

      {/* Pied de page Infos & signature calligraphique */}
      <FooterInfos onReplayDoors={handleReplayDoors} />
    </div>
  );
}

export default App;
