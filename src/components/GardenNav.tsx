import React, { useState } from 'react';
import {
  BookOpen,
  Flower2,
  Home,
  Mail,
  Menu,
  Moon,
  Sprout,
  Sun,
  User,
  X,
} from 'lucide-react';
import { GARDEN_SPACES, GARDENER, type GardenSpaceId } from '../data/gardenData';

const SPACE_ICONS: Record<GardenSpaceId, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  home: Home,
  projects: Flower2,
  skills: Sprout,
  journey: BookOpen,
  about: User,
  contact: Mail,
};

interface GardenNavProps {
  currentSpace: GardenSpaceId;
  onNavigate: (space: GardenSpaceId) => void;
  isNight: boolean;
  onToggleNight: () => void;
}

export const GardenNav: React.FC<GardenNavProps> = ({
  currentSpace,
  onNavigate,
  isNight,
  onToggleNight,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleGo = (space: GardenSpaceId) => {
    setMobileOpen(false);
    onNavigate(space);
  };

  return (
    <>
      <header
        className={`pointer-events-none fixed top-0 left-0 right-0 z-40 px-5 pt-5 sm:px-9 sm:pt-6 ${
          currentSpace === 'home'
            ? ''
            : 'bg-gradient-to-b from-[#181214]/92 via-[#181214]/65 to-transparent pb-6'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleGo('home')}
            className="pointer-events-auto inline-flex items-center gap-2.5 text-left cursor-pointer"
          >
            <svg viewBox="0 0 32 32" className="h-6 w-6 shrink-0" aria-hidden="true">
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                  key={a}
                  cx="16"
                  cy="8"
                  rx="4"
                  ry="6.5"
                  fill="#F0B8BA"
                  opacity="0.95"
                  transform={`rotate(${a} 16 16)`}
                />
              ))}
              <circle cx="16" cy="16" r="3" fill="#E9CAA0" />
            </svg>
            <span className="font-serif text-xl italic tracking-wide text-[#FAF2F2] sm:text-2xl">
              {GARDENER.gardenName}
            </span>
          </button>

          <div className="pointer-events-auto flex items-center gap-3">
            <span className="hidden md:inline font-serif text-sm italic tracking-wide text-[#F0B8BA]">
              Explore · Discover · Grow
            </span>

            <button
              type="button"
              onClick={onToggleNight}
              aria-label={isNight ? 'Switch to daylight garden' : 'Switch to twilight garden'}
              title={isNight ? 'Daylight' : 'Twilight'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F0B8BA]/45 bg-[#23191D]/88 text-[#F0B8BA] backdrop-blur-sm transition-colors hover:border-[#FAF2F2] hover:text-[#FAF2F2] cursor-pointer"
            >
              {isNight ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? 'Close garden menu' : 'Open garden menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F0B8BA]/45 bg-[#23191D]/88 text-[#FAF2F2] backdrop-blur-sm lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Garden sections"
        className="pointer-events-none fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 lg:flex lg:flex-col lg:gap-1.5"
      >
        <div className="pointer-events-auto flex flex-col gap-1 rounded-2xl border border-[#F0B8BA]/30 bg-[#181214]/82 p-2 backdrop-blur-md">
          {GARDEN_SPACES.map((space) => {
            const Icon = SPACE_ICONS[space.id];
            const active = currentSpace === space.id;
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => handleGo(space.id)}
                className={`group flex items-center gap-2.5 rounded-full px-3 py-2 text-left text-xs tracking-wide transition-all cursor-pointer ${
                  active
                    ? 'bg-[#C78388] text-[#181214] font-semibold shadow-sm'
                    : 'text-[#FAF2F2]/90 hover:bg-[#3A2930] hover:text-[#FAF2F2]'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 ${
                    active ? 'text-[#181214]' : 'text-[#F0B8BA]'
                  }`}
                  strokeWidth={1.75}
                />
                <span className="font-sans">{space.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#140E10]/78 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <nav
            onClick={(e) => e.stopPropagation()}
            className="absolute top-20 right-5 left-5 rounded-2xl border border-[#F0B8BA]/40 bg-[#23191D] p-4 shadow-2xl"
          >
            <div className="grid grid-cols-2 gap-2">
              {GARDEN_SPACES.map((space) => {
                const Icon = SPACE_ICONS[space.id];
                const active = currentSpace === space.id;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => handleGo(space.id)}
                    className={`flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-left text-xs font-medium cursor-pointer ${
                      active
                        ? 'bg-[#C78388] text-[#181214] font-semibold'
                        : 'bg-[#2E2126] text-[#FAF2F2]'
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#F0B8BA]" strokeWidth={1.7} />
                    <span>{space.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
