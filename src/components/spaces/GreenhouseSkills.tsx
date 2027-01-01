import React from 'react';
import { motion } from 'framer-motion';
import { Sprout } from 'lucide-react';
import { GREENHOUSE_BEDS } from '../../data/gardenData';

const STAGE_STYLES: Record<string, string> = {
  Perennial: 'border-[#E8AEB0]/55 bg-[#E8AEB0]/18 text-[#FAF2F2]',
  Blooming: 'border-[#F0B2B6]/55 bg-[#F0B2B6]/18 text-[#233027]',
  Growing: 'border-[#E9CAA0]/50 bg-[#E9CAA0]/14 text-[#E9CAA0]',
};

interface GreenhouseSkillsProps {
  isNight: boolean;
}

export const GreenhouseSkills: React.FC<GreenhouseSkillsProps> = ({ isNight }) => {
  return (
    <section
      className={`min-h-screen px-5 pt-24 pb-24 text-[#FAF2F2] transition-colors duration-700 sm:px-10 lg:pl-48 lg:pr-14 ${
        isNight ? 'bg-[#140E10]' : 'bg-[#2E2126]'
      }`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Greenhouse Header + Still Life */}
        <div className="mb-12 grid grid-cols-1 items-end gap-8 border-b border-[#E8AEB0]/30 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#E8AEB0]">
              The Greenhouse · Growing Technical Stack
            </p>
            <h1 className="mt-2.5 font-serif text-4xl font-light sm:text-6xl">
              Skills &amp; <span className="italic text-[#F0B2B6]">Cultivation</span>
            </h1>
            <p className="font-literary mt-4 text-sm leading-relaxed text-[#F5E8E9] sm:text-[15.5px]">
              Technical skills tended across projects and ENSIA coursework —
              spanning programming, machine learning, deep learning, computer
              vision, NLP, quantum computing, web, and security.
            </p>

            {/* Stage Legend */}
            <div className="mt-6 flex flex-wrap gap-3 font-sans text-[10.5px]">
              {(['Perennial', 'Blooming', 'Growing'] as const).map((stage) => (
                <span
                  key={stage}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${STAGE_STYLES[stage]}`}
                >
                  <Sprout className="h-3 w-3" />
                  {stage}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="arch-top overflow-hidden border border-[#E9CAA0]/35 bg-[#1E1518] p-2.5">
              <div className="arch-top relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/workshop-flatlay.jpg"
                  alt="Botanical desk instruments"
                  className="h-full w-full object-cover brightness-90"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1518]/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Five Glasshouse Plant Beds */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {GREENHOUSE_BEDS.map((bed, idx) => (
            <motion.div
              key={bed.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`rounded-2xl border border-[#E8AEB0]/30 bg-[#1E1518]/80 p-6 sm:p-7 ${
                idx === 1 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="border-b border-[#E8AEB0]/22 pb-4">
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#E9CAA0]">
                  Bed {bed.roman} · {bed.botanicalLabel}
                </p>
                <h2 className="mt-1 font-serif text-3xl font-light text-[#FAF2F2]">
                  {bed.title}
                </h2>
                <p className="font-literary mt-1.5 text-xs italic text-[#E8AEB0]">
                  {bed.growthNote}
                </p>
              </div>

              <div
                className={`mt-5 ${
                  idx === 1
                    ? 'grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2'
                    : 'space-y-4'
                }`}
              >
                {bed.plants.map((plant) => (
                  <div
                    key={plant.name}
                    className="border-b border-[#FAF2F2]/10 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif text-xl text-[#FAF2F2]">
                        {plant.name}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-sans text-[9.5px] uppercase tracking-wider ${STAGE_STYLES[plant.stage]}`}
                      >
                        {plant.stage}
                      </span>
                    </div>
                    <p className="font-literary mt-1 text-xs leading-relaxed text-[#F2E2E3]">
                      {plant.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
