import React, { Component, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { billieConfig } from './config/billieConfig';
import { soundEngine } from './utils/soundEngine';
import AmbientBackdrop from './components/AmbientBackdrop';
import NavbarHUD, { SCENE_LIST } from './components/NavbarHUD';
import OpeningScene from './scenes/OpeningScene';
import HeartTreeScene from './scenes/HeartTreeScene';
import BirthdayCakeScene from './scenes/BirthdayCakeScene';
import PahadiSoulScene from './scenes/PahadiSoulScene';
import BalloonPopScene from './scenes/BalloonPopScene';
import MemoryWallScene from './scenes/MemoryWallScene';
import SecretLetterScene from './scenes/SecretLetterScene';
import FinalSurpriseScene from './scenes/FinalSurpriseScene';

const PROGRESS_STORAGE_KEY = 'billieverse_progress_v1';

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-dvh flex-col items-center justify-center bg-[#100609] p-6 text-center text-[#FFF0E5]">
          <h2 className="font-serif text-3xl font-semibold text-[#C21836]">
            Something flickered in Billieverse
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#D98A9B]">
            Tap below to reload this chapter smoothly.
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              this.props.onReset?.();
            }}
            className="mt-5 rounded-full bg-[#8B0000] px-6 py-3 text-sm font-medium text-[#FFF0E5]"
          >
            Return to Start
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          typeof parsed.currentIndex === 'number' &&
          parsed.currentIndex >= 0 &&
          parsed.currentIndex < SCENE_LIST.length
        ) {
          return parsed.currentIndex;
        }
      }
    } catch {
      // Ignore storage error
    }
    return 0;
  });

  const [highestVisited, setHighestVisited] = useState(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.highestVisited === 'number') {
          return Math.min(SCENE_LIST.length - 1, Math.max(0, parsed.highestVisited));
        }
      }
    } catch {
      // Ignore storage error
    }
    return 0;
  });

  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe((playing) => {
      setIsMusicPlaying(playing);
    });
    soundEngine.configureMusic(billieConfig.music);
    soundEngine.startMusic();
    return unsubscribe;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        PROGRESS_STORAGE_KEY,
        JSON.stringify({ currentIndex, highestVisited })
      );
    } catch {
      // Ignore storage error
    }
  }, [currentIndex, highestVisited]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentIndex]);

  const goToScene = (idx) => {
    const clamped = Math.max(0, Math.min(SCENE_LIST.length - 1, idx));
    setCurrentIndex(clamped);
    setHighestVisited((prev) => Math.max(prev, clamped));
  };

  const handleStartMusic = () => {
    if (!isMusicMuted) {
      soundEngine.startMusic();
    }
  };

  // Start music automatically on the very first trusted gesture anywhere (click/tap/key)
  useEffect(() => {
    if (isMusicMuted || isMusicPlaying) return undefined;
    const resumeOnGesture = (e) => {
      if (e.target?.closest?.('[data-music-toggle="true"]')) return;
      if (!isMusicMuted) {
        soundEngine.ensureContext();
        soundEngine.startMusic();
      }
    };
    window.addEventListener('click', resumeOnGesture, { capture: true });
    window.addEventListener('touchend', resumeOnGesture, { capture: true, passive: true });
    window.addEventListener('keydown', resumeOnGesture, { capture: true });
    return () => {
      window.removeEventListener('click', resumeOnGesture, { capture: true });
      window.removeEventListener('touchend', resumeOnGesture, { capture: true });
      window.removeEventListener('keydown', resumeOnGesture, { capture: true });
    };
  }, [isMusicMuted, isMusicPlaying]);

  const handleEnterFromOpening = () => {
    handleStartMusic();
    soundEngine.playSparkleChime();
    goToScene(1);
  };

  const handleToggleMusic = () => {
    const nextMuted = !isMusicMuted;
    setIsMusicMuted(nextMuted);
    soundEngine.setMusicMuted(nextMuted);
    soundEngine.setSfxMuted(nextMuted);
    if (!nextMuted) {
      soundEngine.startMusic();
    }
  };

  const handleReplay = () => {
    setCurrentIndex(0);
    setHighestVisited(SCENE_LIST.length - 1);
  };

  const renderScene = () => {
    switch (currentIndex) {
      case 0:
        return (
          <OpeningScene
            config={billieConfig}
            onStartMusic={handleStartMusic}
            onEnter={handleEnterFromOpening}
          />
        );
      case 1:
        return <HeartTreeScene config={billieConfig} onNext={() => goToScene(2)} />;
      case 2:
        return <BirthdayCakeScene config={billieConfig} onNext={() => goToScene(3)} />;
      case 3:
        return <PahadiSoulScene config={billieConfig} onNext={() => goToScene(4)} />;
      case 4:
        return <BalloonPopScene config={billieConfig} onNext={() => goToScene(5)} />;
      case 5:
        return <MemoryWallScene config={billieConfig} onNext={() => goToScene(6)} />;
      case 6:
        return <SecretLetterScene config={billieConfig} onNext={() => goToScene(7)} />;
      case 7:
        return <FinalSurpriseScene config={billieConfig} onReplay={handleReplay} />;
      default:
        return (
          <OpeningScene
            config={billieConfig}
            onStartMusic={handleStartMusic}
            onEnter={handleEnterFromOpening}
          />
        );
    }
  };

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#100609] text-[#FFF0E5]">
      {/* Global ambient stars & falling rose petals (hidden on initial pure-dark opening & final full-canvas) */}
      {currentIndex > 0 && currentIndex < 7 && (
        <AmbientBackdrop
          showPetals={currentIndex !== 3}
          intensity={currentIndex === 6 ? 'subtle' : 'normal'}
        />
      )}

      <NavbarHUD
        currentIndex={currentIndex}
        highestVisited={highestVisited}
        onSelectScene={goToScene}
        isMusicMuted={isMusicMuted}
        onToggleMusic={handleToggleMusic}
        nickname={billieConfig.person.nickname}
      />

      <SceneErrorBoundary onReset={() => goToScene(0)}>
        <AnimatePresence mode="wait">
          <motion.main
            key={SCENE_LIST[currentIndex]?.id || currentIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.48, ease: 'easeInOut' }}
            className="relative z-10 w-full"
          >
            {renderScene()}
          </motion.main>
        </AnimatePresence>
      </SceneErrorBoundary>
    </div>
  );
}
