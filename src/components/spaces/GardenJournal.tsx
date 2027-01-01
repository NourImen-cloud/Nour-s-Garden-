import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ENTRIES, type JournalCategory } from '../../data/gardenData';

const FILTERS: Array<'All Entries' | JournalCategory> = [
  'All Entries',
  'Education',
  'Experience',
  'Teaching',
  'Hackathons',
  'Certificates',
];

interface GardenJournalProps {
  isNight: boolean;
}

export const GardenJournal: React.FC<GardenJournalProps> = ({ isNight }) => {
  const [selected, setSelected] = useState<'All Entries' | JournalCategory>('All Entries');

  const entries = useMemo(() => {
    if (selected === 'All Entries') return JOURNAL_ENTRIES;
    return JOURNAL_ENTRIES.filter((e) => e.category === selected);
  }, [selected]);

  const bg = isNight ? 'bg-[#140E10]' : 'bg-[#23191D]';
  const pageBg = isNight ? 'bg-[#241A1E]' : 'bg-[#2E2126]';

  return (
    <section className={`min-h-screen px-5 pt-24 pb-24 text-[#FAF2F2] transition-colors duration-700 sm:px-10 lg:pl-48 lg:pr-14 ${bg}`}>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 border-b border-[#E8AEB0]/25 pb-9">
          <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#E8AEB0]">
            The Garden Journal · Field Notes &amp; Milestones
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-light text-[#FAF2F2] sm:text-6xl">
            Seasons &amp; <span className="italic text-[#F0B2B6]">Journey</span>
          </h1>
          <p className="font-literary mt-4 max-w-2xl text-sm leading-relaxed text-[#F2E2E3]/82 sm:text-[15.5px]">
            A record of studies at ENSIA, internship engineering at IRIS,
            teaching at AI Camp, mentoring at HAICK 2026, and certificates in
            AI and quantum computing.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'border-[#F0B2B6] bg-[#B56F77] text-[#FAF2F2]'
                      : 'border-[#E8AEB0]/35 text-[#F2E2E3]/80 hover:border-[#F0B2B6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative pl-6 sm:pl-9">
          <div className="absolute top-2 bottom-2 left-2 w-px bg-[#E8AEB0]/45 sm:left-3" />

          <div className="space-y-7">
            {entries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: idx * 0.05 }}
                className="relative"
              >
                <span className="absolute top-7 -left-[22px] h-3 w-3 rounded-full border-2 border-[#F0B2B6] bg-[#2E2126] sm:-left-[30px]" />

                <div className={`rounded-2xl border border-[#E8AEB0]/25 p-6 sm:p-8 ${pageBg}`}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#E9CAA0]">
                          {entry.code}
                        </span>
                        <span className="rounded-full bg-[#E8AEB0]/18 px-2.5 py-0.5 font-sans text-[10px] font-medium text-[#E8AEB0]">
                          {entry.category}
                        </span>
                      </div>

                      <h2 className="mt-2.5 font-serif text-2xl font-medium text-[#FAF2F2] sm:text-3xl">
                        {entry.title}
                      </h2>
                      <p className="font-serif text-base italic text-[#F0B2B6]">
                        {entry.organization}
                        {entry.location ? ` · ${entry.location}` : ''}
                      </p>

                      <p className="font-literary mt-3.5 text-sm leading-relaxed text-[#F2E2E3]/86">
                        {entry.summary}
                      </p>

                      {entry.points && (
                        <ul className="font-literary mt-4 space-y-1.5 border-l-2 border-[#F0B2B6]/70 pl-4 text-xs leading-relaxed text-[#F2E2E3]/80 sm:text-[13px]">
                          {entry.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      )}

                      {entry.linkUrl && (
                        <a
                          href={entry.linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1 font-sans text-xs font-medium text-[#E9CAA0] underline decoration-[#F0B2B6]/70 underline-offset-4 hover:text-[#FAF2F2]"
                        >
                          {entry.linkLabel ?? entry.linkUrl}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <div className="shrink-0 sm:text-right">
                      <span className="inline-block rounded-full border border-[#E9CAA0]/50 px-3 py-1 font-sans text-[11px] font-medium text-[#E9CAA0]">
                        {entry.period}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
