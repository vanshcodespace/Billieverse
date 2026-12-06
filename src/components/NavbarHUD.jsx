import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Sparkles, Compass, X } from 'lucide-react';

export const SCENE_LIST = [
  { id: 'opening', label: 'A Message', short: '01' },
  { id: 'heart-tree', label: 'Heart Tree', short: '02' },
  { id: 'cake', label: '23rd Cake', short: '03' },
  { id: 'pahadi-soul', label: 'Pahadi Soul', short: '04' },
  { id: 'balloons', label: '7 Wishes', short: '05' },
  { id: 'memory-wall', label: 'Memory Wall', short: '06' },
  { id: 'secret-letter', label: 'Secret Letter', short: '07' },
  { id: 'final-surprise', label: 'Finale', short: '08' },
];

export default function NavbarHUD({
  currentIndex,
  highestVisited,
  onSelectScene,
  isMusicMuted,
  onToggleMusic,
  nickname = 'Billie',
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Keep Opening screen ultra-minimal until user enters
  if (currentIndex === 0) {
    return (
      <div className="fixed top-[max(1rem,env(safe-area-inset-top))] right-4 z-50">
        <button
          data-music-toggle="true"
          onClick={onToggleMusic}
          aria-label={isMusicMuted ? 'Unmute background music' : 'Mute background music'}
          className="flex items-center gap-2 rounded-full border border-[#D98A9B]/25 bg-[#100609]/75 px-3.5 py-2 text-xs text-[#FFF0E5]/85 backdrop-blur-md transition hover:border-[#C21836] hover:text-[#FFF0E5] cursor-pointer"
        >
          {isMusicMuted ? (
            <VolumeX className="h-4 w-4 text-[#D98A9B]" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#C21836]" />
          )}
          <span className="hidden sm:inline">{isMusicMuted ? 'Sound Off' : 'Sound On'}</span>
        </button>
      </div>
    );
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 sm:px-6 pointer-events-none">
        {/* Left badge */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="pointer-events-auto flex max-w-[74vw] items-center gap-1.5 sm:gap-2 rounded-full border border-[#D98A9B]/25 bg-[#100609]/75 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-medium text-[#FFF0E5] shadow-lg backdrop-blur-md transition hover:border-[#C21836]/70 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C21836]" />
          <span className="font-serif text-sm tracking-wide shrink-0">{nickname}verse</span>
          <span className="text-[#D98A9B]/70 shrink-0">•</span>
          <span className="truncate text-[#D98A9B]">{SCENE_LIST[currentIndex]?.label}</span>
          <Compass className="ml-0.5 h-3.5 w-3.5 shrink-0 text-[#D98A9B]/80" />
        </button>

        {/* Center progress dots (desktop) */}
        <nav
          aria-label="Birthday journey chapters"
          className="pointer-events-auto hidden md:flex items-center gap-1.5 rounded-full border border-[#D98A9B]/20 bg-[#100609]/75 px-3.5 py-2 backdrop-blur-md"
        >
          {SCENE_LIST.map((scene, idx) => {
            const isActive = idx === currentIndex;
            const isUnlocked = idx <= highestVisited;
            return (
              <button
                key={scene.id}
                onClick={() => isUnlocked && onSelectScene(idx)}
                disabled={!isUnlocked}
                title={isUnlocked ? scene.label : 'Continue the journey to unlock'}
                className={`group relative flex h-5 items-center justify-center px-1 transition ${
                  isUnlocked ? 'cursor-pointer' : 'cursor-not-allowed opacity-35'
                }`}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-2.5 w-6 bg-gradient-to-r from-[#8B0000] to-[#C21836] shadow-[0_0_10px_#C21836]'
                      : isUnlocked
                      ? 'h-2 w-2 bg-[#D98A9B]/60 group-hover:bg-[#FFF0E5]'
                      : 'h-1.5 w-1.5 bg-[#D98A9B]/30'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right music toggle */}
        <button
          data-music-toggle="true"
          onClick={onToggleMusic}
          aria-label={isMusicMuted ? 'Unmute background music' : 'Mute background music'}
          className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#D98A9B]/25 bg-[#100609]/75 px-3.5 py-2 text-xs text-[#FFF0E5] shadow-lg backdrop-blur-md transition hover:border-[#C21836]/70 cursor-pointer"
        >
          {isMusicMuted ? (
            <VolumeX className="h-4 w-4 text-[#D98A9B]" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#C21836]" />
          )}
          <span className="hidden sm:inline">{isMusicMuted ? 'Muted' : 'Music'}</span>
        </button>
      </header>

      {/* Chapter drawer / modal */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-start bg-black/60 p-4 pt-16 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="card-glass-burgundy w-full max-w-xs rounded-2xl p-4"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#D98A9B]/15 pb-2.5">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#FFF0E5]">
                    {nickname}’s 23rd Journey
                  </p>
                  <p className="text-xs text-[#D98A9B]">Jump to any unlocked chapter</p>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full p-1.5 text-[#D98A9B] hover:bg-[#8B0000]/30 hover:text-[#FFF0E5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-1.5">
                {SCENE_LIST.map((scene, idx) => {
                  const isActive = idx === currentIndex;
                  const isUnlocked = idx <= highestVisited;
                  return (
                    <button
                      key={scene.id}
                      disabled={!isUnlocked}
                      onClick={() => {
                        onSelectScene(idx);
                        setMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition ${
                        isActive
                          ? 'bg-gradient-to-r from-[#8B0000] to-[#B00020] text-[#FFF0E5] shadow-md'
                          : isUnlocked
                          ? 'text-[#FFF0E5]/85 hover:bg-[#4A001F]/60'
                          : 'cursor-not-allowed text-[#D98A9B]/35'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono text-xs opacity-70">{scene.short}</span>
                        <span>{scene.label}</span>
                      </span>
                      {isActive && <span className="text-[11px] uppercase tracking-wider">Now</span>}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
