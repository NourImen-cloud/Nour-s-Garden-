import React from 'react';
import { Globe2 } from 'lucide-react';
import { BotanicalBloom } from '../BotanicalBloom';
import { GARDENER, SPOKEN_LANGUAGES } from '../../data/gardenData';

interface MeetTheGardenerProps {
  isNight: boolean;
}

export const MeetTheGardener: React.FC<MeetTheGardenerProps> = ({ isNight }) => {
  const bg = isNight ? 'bg-[#140E10]' : 'bg-[#23191D]';
  const cardBg = isNight ? 'bg-[#241A1E]' : 'bg-[#2E2126]';

  return (
    <section className={`min-h-screen px-5 pt-24 pb-24 text-[#FAF2F2] transition-colors duration-700 sm:px-10 lg:pl-48 lg:pr-14 ${bg}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 border-b border-[#E8AEB0]/25 pb-8">
          <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#E8AEB0]">
            Meet the Gardener · About
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-light text-[#FAF2F2] sm:text-6xl">
            {GARDENER.fullName}
          </h1>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:max-w-none">
              <div className={`arch-top overflow-hidden border border-[#E8AEB0]/35 p-2.5 ${cardBg}`}>
                <div className="arch-top relative aspect-[4/5] overflow-hidden">
                  <img
                    src="/images/imen-about.jpg"
                    alt="Imen Nour El Houda Boudjira in Algiers with Maqam Echahid at sunset"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className={`mt-5 flex items-center justify-between rounded-2xl border border-[#E8AEB0]/28 px-5 py-4 ${cardBg}`}>
                <div>
                  <p className="font-serif text-xl text-[#FAF2F2]">{GARDENER.role}</p>
                  <p className="font-sans text-xs text-[#E8AEB0]">{GARDENER.location}</p>
                </div>
                <BotanicalBloom
                  kind="peony"
                  petalColor="#F0B2B6"
                  centerColor="#E9CAA0"
                  className="h-12 w-12 shrink-0 animate-sway"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <p className="font-serif text-2xl leading-snug italic text-[#F0B2B6] sm:text-3xl">
              {GARDENER.intro}
            </p>

            <div className="font-literary space-y-4 text-sm leading-[1.82] text-[#F2E2E3]/86 sm:text-[15.5px]">
              {GARDENER.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className={`rounded-2xl border-l-4 border-[#F0B2B6] px-6 py-5 ${cardBg}`}>
              <p className="font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#E9CAA0]">
                Currently Tending
              </p>
              <ul className="font-literary mt-3 space-y-2 text-sm text-[#FAF2F2]">
                {GARDENER.currentlyTending.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8AEB0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#E8AEB0]">
                Interests
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {GARDENER.interests.map((interest) => (
                  <span
                    key={interest}
                    className={`rounded-full border border-[#E8AEB0]/35 px-3.5 py-1.5 font-sans text-xs text-[#FAF2F2] ${cardBg}`}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#E8AEB0]">
                <Globe2 className="h-3.5 w-3.5 text-[#E9CAA0]" />
                <span>Languages</span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SPOKEN_LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className={`rounded-xl border border-[#E8AEB0]/25 px-4 py-3 ${cardBg}`}
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-serif text-xl text-[#FAF2F2]">{lang.name}</span>
                      <span className="font-sans text-[11px] text-[#E9CAA0]">{lang.level}</span>
                    </div>
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#E8AEB0]/22">
                      <div
                        className="h-full rounded-full bg-[#F0B2B6]"
                        style={{ width: `${lang.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E9CAA0]/35 bg-[#B56F77]/30 px-6 py-5 text-[#FAF2F2]">
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#E9CAA0]">
                Availability
              </p>
              <p className="font-literary mt-1.5 text-sm leading-relaxed">
                {GARDENER.availability}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
