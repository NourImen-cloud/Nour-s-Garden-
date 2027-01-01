import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { GardenSpaceId } from './data/gardenData';
import { GardenAtmosphere } from './components/GardenAtmosphere';
import { GardenNav } from './components/GardenNav';
import { ConservatoryHome } from './components/spaces/ConservatoryHome';
import { FlowerBedsProjects } from './components/spaces/FlowerBedsProjects';
import { GreenhouseSkills } from './components/spaces/GreenhouseSkills';
import { GardenJournal } from './components/spaces/GardenJournal';
import { MeetTheGardener } from './components/spaces/MeetTheGardener';
import { GardenGateContact } from './components/spaces/GardenGateContact';

const VALID_SPACES: GardenSpaceId[] = [
  'home',
  'projects',
  'skills',
  'journey',
  'about',
  'contact',
];

function getInitialSpace(): GardenSpaceId {
  const hash = window.location.hash.replace('#', '') as GardenSpaceId;
  return VALID_SPACES.includes(hash) ? hash : 'home';
}

export function App() {
  const [currentSpace, setCurrentSpace] = useState<GardenSpaceId>(getInitialSpace);
  const [isNight, setIsNight] = useState(false);

  const navigate = useCallback((space: GardenSpaceId) => {
    setCurrentSpace(space);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const hash = space === 'home' ? '' : `#${space}`;
    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash || window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const sync = () => {
      setCurrentSpace(getInitialSpace());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  const renderSpace = () => {
    switch (currentSpace) {
      case 'home':
        return <ConservatoryHome isNight={isNight} onNavigate={navigate} />;
      case 'projects':
        return <FlowerBedsProjects isNight={isNight} />;
      case 'skills':
        return <GreenhouseSkills isNight={isNight} />;
      case 'journey':
        return <GardenJournal isNight={isNight} />;
      case 'about':
        return <MeetTheGardener isNight={isNight} />;
      case 'contact':
        return <GardenGateContact isNight={isNight} />;
      default:
        return <ConservatoryHome isNight={isNight} onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative transition-colors duration-700 ${
          currentSpace === 'home' ? 'h-screen overflow-hidden' : 'min-h-screen'
        } ${
          isNight ? 'bg-[#140E10] text-[#FAF2F2]' : 'bg-[#23191D] text-[#FAF2F2]'
        }`}
      >
        <div className="botanical-grain" aria-hidden="true" />
        <GardenAtmosphere isNight={isNight} />

        <GardenNav
          currentSpace={currentSpace}
          onNavigate={navigate}
          isNight={isNight}
          onToggleNight={() => setIsNight((prev) => !prev)}
        />

        <AnimatePresence mode="wait">
          <motion.main
            key={currentSpace}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="min-h-screen"
          >
            {renderSpace()}
          </motion.main>
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
