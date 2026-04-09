import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import LandingPage1 from './LandingPage1';
import LandingPage2 from './LandingPage2';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('LandingPage1');
  const [transitionType, setTransitionType] = useState('push');

  const handleNavigate = (screen: string, transition: string) => {
    setTransitionType(transition);
    setCurrentScreen(screen);
  };

  const variants = {
    initial: (direction: string) => ({
      x: direction === 'push' ? '100%' : '-100%',
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: 'easeInOut' },
    },
    exit: (direction: string) => ({
      x: direction === 'push' ? '-100%' : '100%',
      opacity: 0,
      transition: { duration: 0.3, ease: 'easeInOut' },
    }),
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      <AnimatePresence mode="wait" custom={transitionType}>
        {currentScreen === 'LandingPage1' && (
          <motion.div
            key="LandingPage1"
            custom={transitionType}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 overflow-y-auto"
          >
            <LandingPage1 onNavigate={handleNavigate} />
          </motion.div>
        )}
        {currentScreen === 'LandingPage2' && (
          <motion.div
            key="LandingPage2"
            custom={transitionType}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 overflow-y-auto"
          >
            <LandingPage2 onNavigate={handleNavigate} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
