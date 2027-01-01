import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { BotanicalBloom } from '../BotanicalBloom';
import { GithubIcon } from '../BrandIcons';
import {
  GARDEN_PROJECTS,
  type GardenProject,
  type ProjectBed,
} from '../../data/gardenData';

type BedFilter = 'All Beds' | ProjectBed;

const BEDS: BedFilter[] = [
  'All Beds',
  'AI & Safety',
  'Web & Interactive',
  'Tools & Apps',
  'ML & Security',
];

interface FlowerBedsProjectsProps {
  isNight: boolean;
}

export const FlowerBedsProjects: React.FC<FlowerBedsProjectsProps> = ({
  isNight,
}) => {
  const [selectedBed, setSelectedBed] = useState<BedFilter>('All Beds');
  const [openProject, setOpenProject] = useState<GardenProject | null>(null);

  useEffect(() => {
    if (!openProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openProject]);

  const projects = useMemo(() => {
    if (selectedBed === 'All Beds') return GARDEN_PROJECTS;
    return GARDEN_PROJECTS.filter((p) => p.bed === selectedBed);
  }, [selectedBed]);

  const pageBg = isNight ? 'bg-[#140E10]' : 'bg-[#23191D]';
  const cardBg = isNight ? 'bg-[#241A1E]' : 'bg-[#2E2126]';
  const innerBg = isNight ? 'bg-[#1B1316]' : 'bg-[#1E1518]';

  return (
    <section className={`min-h-screen px-5 pt-24 pb-24 text-[#FAF2F2] transition-colors duration-700 sm:px-10 lg:pl-48 lg:pr-14 ${pageBg}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 border-b border-[#E8AEB0]/25 pb-9">
          <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#E8AEB0]">
            The Flower Beds · {GARDEN_PROJECTS.length} Specimens in Bloom
          </p>
          <h1 className="mt-2.5 font-serif text-4xl font-light text-[#FAF2F2] sm:text-6xl">
            Projects &amp; <span className="italic text-[#F0B2B6]">Creations</span>
          </h1>
          <p className="font-literary mt-4 max-w-2xl text-sm leading-relaxed text-[#F2E2E3]/82 sm:text-[15.5px]">
            Every completed project has its own flower and botanical note. Click
            any specimen to let it bloom open with its full story, purpose,
            role, stack, and links.
          </p>

          <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by garden bed">
            {BEDS.map((bed) => {
              const active = selectedBed === bed;
              return (
                <button
                  key={bed}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedBed(bed)}
                  className={`rounded-full border px-4 py-1.5 font-sans text-xs font-medium tracking-wide transition-all cursor-pointer ${
                    active
                      ? 'border-[#F0B2B6] bg-[#B56F77] text-[#FAF2F2]'
                      : 'border-[#E8AEB0]/35 text-[#F2E2E3]/80 hover:border-[#F0B2B6] hover:text-[#FAF2F2]'
                  }`}
                >
                  {bed}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: Math.min(idx * 0.03, 0.25) }}
              className={`group flex flex-col justify-between rounded-2xl border border-[#E8AEB0]/25 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#F0B2B6]/75 hover:shadow-2xl ${cardBg}`}
            >
              <div>
                <button
                  type="button"
                  onClick={() => setOpenProject(project)}
                  className={`relative flex w-full items-center justify-between overflow-hidden rounded-xl border border-[#E8AEB0]/22 p-4 text-left cursor-pointer ${innerBg}`}
                >
                  <div className="min-w-0 pr-2">
                    <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#E9CAA0]">
                      {project.specimenCode} · {project.year}
                    </p>
                    <p className="mt-1 font-serif text-lg italic text-[#FAF2F2]">
                      {project.flower.name}
                    </p>
                    <p className="font-literary text-[11px] italic text-[#E8AEB0]">
                      {project.flower.meaning}
                    </p>
                  </div>

                  <div
                    className="animate-sway shrink-0 transition-transform duration-500 group-hover:scale-110"
                    style={{ animationDelay: `${(idx % 5) * 0.6}s` }}
                  >
                    <BotanicalBloom
                      kind={project.flower.kind}
                      petalColor={project.flower.petalColor}
                      centerColor={project.flower.centerColor}
                      className="h-16 w-16"
                    />
                  </div>
                </button>

                <div className="mt-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-sans text-[10px] tracking-[0.14em] uppercase text-[#E8AEB0]">
                      {project.bed}
                    </span>
                    {project.badge && (
                      <span className="rounded-full bg-[#F0B2B6]/18 px-2.5 py-0.5 font-sans text-[9.5px] font-medium text-[#F0B2B6]">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-1.5 font-serif text-2xl font-medium text-[#FAF2F2]">
                    <button
                      type="button"
                      onClick={() => setOpenProject(project)}
                      className="text-left hover:underline decoration-[#F0B2B6] underline-offset-4 cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h2>
                  <p className="font-literary mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#F2E2E3]/76 sm:text-[13px]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E8AEB0]/20 pt-3.5">
                <button
                  type="button"
                  onClick={() => setOpenProject(project)}
                  className="inline-flex items-center gap-1 font-sans text-[11px] font-medium tracking-wide text-[#FAF2F2] transition-colors hover:text-[#F0B2B6] cursor-pointer"
                >
                  Open Bloom
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#F0B2B6]" />
                </button>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="text-[#E8AEB0] transition-colors hover:text-[#E9CAA0]"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="text-[#E9CAA0] transition-colors hover:text-[#FAF2F2]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Blooming Botanical Specimen Card Modal */}
      <AnimatePresence>
        {openProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0A0C]/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${openProject.title} botanical specimen card`}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl border border-[#E9CAA0]/35 bg-[#261C20] text-[#FAF2F2] shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setOpenProject(null)}
                aria-label="Close specimen card"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8AEB0]/45 bg-[#1C1417]/90 text-[#FAF2F2] transition-colors hover:border-[#F0B2B6] hover:text-[#F0B2B6] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center justify-center bg-[#1B1316] p-7 text-center md:col-span-5">
                <div className="animate-bloom">
                  <BotanicalBloom
                    kind={openProject.flower.kind}
                    petalColor={openProject.flower.petalColor}
                    centerColor={openProject.flower.centerColor}
                    className="h-32 w-32 drop-shadow-lg"
                  />
                </div>
                <p className="mt-3 font-serif text-2xl italic text-[#FAF2F2]">
                  {openProject.flower.name}
                </p>
                <p className="font-literary text-xs italic text-[#E8AEB0]">
                  {openProject.flower.latin}
                </p>
                <p className="mt-2 rounded-full border border-[#E9CAA0]/40 px-3 py-1 font-sans text-[10px] tracking-wider uppercase text-[#E9CAA0]">
                  {openProject.flower.meaning}
                </p>

                {openProject.image && (
                  <div className="mt-6 w-full overflow-hidden rounded-xl border border-[#E8AEB0]/25">
                    <img
                      src={openProject.image}
                      alt={openProject.title}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <p className="font-sans text-[10.5px] tracking-[0.2em] uppercase text-[#E9CAA0]">
                    {openProject.specimenCode} · {openProject.year} · {openProject.bed}
                    {openProject.badge ? ` · ${openProject.badge}` : ''}
                  </p>
                  <h2 className="mt-2 font-serif text-4xl font-light text-[#FAF2F2]">
                    {openProject.title}
                  </h2>
                  <p className="font-serif text-lg italic text-[#F0B2B6]">
                    {openProject.subtitle}
                  </p>

                  <p className="font-literary mt-4 text-sm leading-relaxed text-[#F2E2E3]/90">
                    {openProject.summary}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#E8AEB0]/22 pt-4 text-sm">
                    <div>
                      <span className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8AEB0]">
                        Purpose
                      </span>
                      <p className="font-literary mt-0.5 text-[#F2E2E3]/86">
                        {openProject.purpose}
                      </p>
                    </div>
                    <div>
                      <span className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-[#E8AEB0]">
                        My Role
                      </span>
                      <p className="font-literary mt-0.5 text-[#F2E2E3]/86">
                        {openProject.role}
                      </p>
                    </div>
                  </div>

                  {openProject.challengeDetails && (
                    <div className="mt-5 space-y-2 rounded-xl border border-[#E9CAA0]/30 bg-[#1B1316] p-4 text-xs leading-relaxed text-[#F2E2E3]/90">
                      <p>
                        <strong className="text-[#E9CAA0]">Scenario:</strong> {openProject.challengeDetails.scenario}
                      </p>
                      <p>
                        <strong className="text-[#F0B2B6]">Defender Agent:</strong> {openProject.challengeDetails.defender}
                      </p>
                      <p>
                        <strong className="text-[#E8AEB0]">Attacker Agent:</strong> {openProject.challengeDetails.attacker}
                      </p>
                      <p>
                        <strong className="text-[#FAF2F2]">Evaluation:</strong> {openProject.challengeDetails.evaluation}
                      </p>
                    </div>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {openProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#E8AEB0]/35 bg-[#1B1316] px-3 py-1 font-sans text-[11px] text-[#FAF2F2]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3 border-t border-[#E8AEB0]/22 pt-5">
                  {openProject.liveUrl && (
                    <a
                      href={openProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#B56F77] px-5 py-2.5 font-sans text-xs font-medium text-[#FAF2F2] transition-colors hover:bg-[#F0B2B6] hover:text-[#1C1417]"
                    >
                      Visit Live Project
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {openProject.githubUrl && (
                    <a
                      href={openProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#E8AEB0]/50 px-5 py-2.5 font-sans text-xs font-medium text-[#FAF2F2] transition-colors hover:border-[#E9CAA0] hover:text-[#E9CAA0]"
                    >
                      GitHub Repo
                      <GithubIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
