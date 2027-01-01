import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { DelicateButterfly } from '../BotanicalBloom';
import { GithubIcon, LinkedinIcon } from '../BrandIcons';
import { GARDENER, type GardenSpaceId } from '../../data/gardenData';

interface ConservatoryHomeProps {
  isNight: boolean;
  onNavigate: (space: GardenSpaceId) => void;
}

export const ConservatoryHome: React.FC<ConservatoryHomeProps> = ({
  isNight,
  onNavigate,
}) => {
  return (
    <section className="fixed inset-0 h-screen w-screen overflow-hidden bg-[#1D1417] text-[#FAF2F2]">
      {/* Full-bleed edge-to-edge conservatory photograph (Zero black bars!) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/nours-garden-clean.jpg"
          alt="Victorian conservatory with pink roses under a glass bell jar"
          className={`h-full w-full object-cover object-right transition-all duration-700 ${
            isNight ? 'brightness-[0.68] contrast-[1.06]' : 'brightness-[0.98]'
          }`}
          draggable={false}
        />

        {/* Smooth rosewood editorial veil covering only the left text zone so zero baked-in text shows */}
        <div
          className="absolute inset-0"
          style={{
            background: isNight
              ? 'linear-gradient(90deg, #160F12 0%, #160F12 36%, rgba(22,15,18,0.96) 44%, rgba(22,15,18,0.48) 54%, rgba(22,15,18,0.12) 66%, rgba(22,15,18,0.18) 100%)'
              : 'linear-gradient(90deg, #1E1518 0%, #1E1518 36%, rgba(30,21,24,0.95) 44%, rgba(30,21,24,0.42) 53%, rgba(30,21,24,0.04) 64%, rgba(30,21,24,0.06) 100%)',
          }}
        />

        {/* Soft top bar scrim so header text is razor sharp */}
        <div
          className="absolute top-0 right-0 left-0 h-[12%]"
          style={{
            background:
              'linear-gradient(to bottom, #1C1417 0%, rgba(28,20,23,0.92) 48%, rgba(28,20,23,0) 100%)',
          }}
        />

        {/* Soft bottom edge scrim covering corner icons cleanly */}
        <div
          className="absolute right-0 bottom-0 left-0 h-[14%]"
          style={{
            background:
              'linear-gradient(to top, #1C1417 0%, rgba(28,20,23,0.94) 55%, rgba(28,20,23,0) 100%)',
          }}
        />
      </div>

      {/* Real, Crisp, High-Contrast Hero Typography & CTA */}
      <div className="relative z-20 flex h-full w-full items-center px-6 pt-12 pb-12 sm:px-12 lg:pl-44 lg:pr-16">
        <div className="max-w-lg">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-sans text-[11px] font-medium tracking-[0.24em] uppercase text-[#F0B8BA]"
          >
            {GARDENER.fullName}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-serif text-[3.5rem] font-normal leading-[0.94] tracking-[0.01em] text-[#FAF2F2] sm:text-[4.8rem] lg:text-[5.5rem]"
          >
            A Garden
            <span className="mt-1 flex items-center gap-3 italic text-[#F8DFE1]">
              of Ideas
              <DelicateButterfly
                color="#F0B8BA"
                className="h-9 w-9 shrink-0 -translate-y-2 opacity-95 sm:h-11 sm:w-11"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="font-literary mt-6 max-w-sm text-[15px] leading-[1.7] text-[#F5E6E7] sm:text-base"
          >
            A collection of projects, experiments, and coursework built along
            the way.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-3 rounded-full border border-[#F0B8BA]/80 bg-[#2E2126]/85 px-8 py-3.5 font-sans text-sm font-medium tracking-wide text-[#FAF2F2] transition-all duration-300 hover:border-[#F0B8BA] hover:bg-[#C78388] hover:text-[#181214] cursor-pointer"
            >
              <span>Step In</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('journey')}
              className="font-serif text-lg italic text-[#F0B8BA] underline decoration-[#F0B8BA]/60 underline-offset-4 transition-colors hover:text-[#FAF2F2] cursor-pointer"
            >
              Garden Journal
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Left Subtle Navigation Hint */}
      <button
        type="button"
        onClick={() => onNavigate('projects')}
        className="fixed bottom-5 left-6 z-30 hidden items-center gap-2 font-serif text-sm italic text-[#F0B8BA] transition-colors hover:text-[#FAF2F2] sm:inline-flex sm:left-9 cursor-pointer"
      >
        <span>Enter the Flower Beds →</span>
      </button>

      {/* Bottom-Right Real Social Links */}
      <div className="fixed right-6 bottom-4 z-30 flex items-center gap-2.5 sm:right-9 sm:bottom-5">
        <a
          href={GARDENER.contact.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0B8BA]/50 bg-[#23191D]/90 text-[#FAF2F2] transition-colors hover:border-[#F0B8BA] hover:bg-[#C78388] hover:text-[#181214]"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
        <a
          href={GARDENER.contact.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0B8BA]/50 bg-[#23191D]/90 text-[#FAF2F2] transition-colors hover:border-[#F0B8BA] hover:bg-[#C78388] hover:text-[#181214]"
        >
          <LinkedinIcon className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${GARDENER.contact.email}`}
          aria-label="Email"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F0B8BA]/50 bg-[#23191D]/90 text-[#FAF2F2] transition-colors hover:border-[#F0B8BA] hover:bg-[#C78388] hover:text-[#181214]"
        >
          <Mail className="h-4 w-4" strokeWidth={1.6} />
        </a>
      </div>
    </section>
  );
};
