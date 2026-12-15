import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink, Layers, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

const CATEGORIES: ProjectCategory[] = ['All', 'Full Stack', 'AI & ML', 'Generative AI'];

const RANK_STYLES: Record<ProjectItem['rank'], string> = {
  'S-RANK': 'bg-[#B8D66A] text-[#171916] border-[#171916]',
  'A-RANK': 'bg-[#171916] text-[#F2F0E9] border-[#171916]',
  'B-RANK': 'bg-[#FFFFFF] text-[#171916] border-[#171916]',
};

function ArchitectureSchematic({ project }: { project: ProjectItem }) {
  return (
    <div className="w-full h-full min-h-[280px] sm:min-h-[340px] bg-[#171916] text-[#F2F0E9] p-7 sm:p-9 flex flex-col justify-between manga-halftone-dark">
      <div className="flex items-center justify-between border-b border-[#A8A69E]/25 pb-4">
        <span className="text-xs font-mono uppercase tracking-wider text-[#B8D66A]">
          System Blueprint · {project.index}
        </span>
        <Layers className="w-4 h-4 text-[#B8D66A]" aria-hidden="true" />
      </div>

      <div className="my-6 space-y-4">
        {project.architectureSummary.map((layer, idx) => (
          <div key={layer} className="flex items-center gap-4">
            <span className="w-7 h-7 flex items-center justify-center bg-[#171916] border border-[#B8D66A] text-[#B8D66A] text-xs font-mono shrink-0 tabular-nums">
              0{idx + 1}
            </span>
            <div className="flex-1 border-b border-[#A8A69E]/25 pb-2">
              <p className="text-sm font-medium text-white">{layer}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#A8A69E]">
        {project.technologies.slice(0, 5).map((tech, idx) => (
          <span key={tech} className="inline-flex items-center gap-3">
            <span>{tech}</span>
            {idx < Math.min(project.technologies.length, 5) - 1 && <span aria-hidden="true">/</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(selectedCategory));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="bg-[#F2F0E9] text-[#171916] py-20 lg:py-28 border-b border-[#171916]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#171916]/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#52544D] mb-3">
              02 · 任務 · Featured Missions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#171916]">
              Selected engineering work.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border-[1.5px] border-[#171916] panel-ink-sm self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#171916] text-[#B8D66A]'
                      : 'text-[#3A3C36] hover:text-[#171916]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Alternating Manga-Framed Project Spreads */}
        <div className="divide-y divide-[#171916]/20">
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const showImage = project.imageUrl && !failedImages[project.id];

            return (
              <motion.article
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="py-14 lg:py-18 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Manga Panel Preview Frame */}
                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="group relative block w-full text-left overflow-hidden border-[1.5px] border-[#171916] panel-ink bg-white cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform focus-visible:ring-2 focus-visible:ring-[#171916]"
                    aria-label={`Inspect case study for ${project.title}`}
                  >
                    {/* Crisp Corner Rank Stamp */}
                    <span
                      className={`absolute top-3 left-3 z-10 px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider border ${RANK_STYLES[project.rank]}`}
                    >
                      {project.rank}
                    </span>

                    {showImage ? (
                      <div className="aspect-[4/3] overflow-hidden bg-[#E5E2D9]">
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <ArchitectureSchematic project={project} />
                    )}
                  </button>
                </div>

                {/* Project Storytelling */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-mono text-[#52544D] mb-3">
                    <span className="tabular-nums font-semibold text-[#171916]">
                      MISSION {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.statusLabel}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#171916] mb-2">
                    {project.title}
                  </h3>

                  <p className="text-base sm:text-lg font-medium text-[#2F312C] mb-4">
                    {project.oneLiner}
                  </p>

                  <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#3A3C36] mb-6">
                    <div>
                      <span className="font-semibold text-[#171916]">Problem: </span>
                      <span>{project.problem}</span>
                    </div>

                    <ul className="space-y-1.5 list-disc pl-4 marker:text-[#171916]">
                      {project.features.slice(0, 3).map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>

                    <div className="pt-1">
                      <span className="font-semibold text-[#171916]">Contribution: </span>
                      <span>{project.contribution}</span>
                    </div>
                  </div>

                  {/* Verified Technologies (unboxed clean typographic row) */}
                  <div className="py-3.5 border-y border-[#171916]/15 mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#3A3C36]">
                    {project.technologies.map((tech, tIdx) => (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {tIdx < project.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-[#A8A69E]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-3.5 text-sm font-semibold">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#171916] text-[#F2F0E9] border border-[#171916] hover:bg-[#2a2d28] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B8D66A]" aria-hidden="true" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-[#171916] text-[#171916] hover:bg-[#B8D66A] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.apiDocsUrl && (
                      <a
                        href={project.apiDocsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#3A3C36] hover:text-[#171916] underline underline-offset-4 whitespace-nowrap shrink-0"
                      >
                        <span>API Docs</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1 text-[#171916] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer ml-auto"
                    >
                      <span>Mission Brief</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Mission Brief Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#171916]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F2F0E9] text-[#171916] max-w-3xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#171916] panel-ink-lime p-6 sm:p-10"
            >
              <div className="flex items-start justify-between gap-6 border-b border-[#171916]/20 pb-5 mb-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className={`px-2 py-0.5 text-[11px] font-mono font-bold border ${RANK_STYLES[activeProject.rank]}`}
                    >
                      {activeProject.rank}
                    </span>
                    <span className="text-xs font-mono text-[#52544D]">
                      MISSION {activeProject.index} · {activeProject.subtitle}
                    </span>
                  </div>
                  <h3 id="case-study-title" className="font-display text-2xl sm:text-3xl font-semibold">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close mission brief"
                  className="p-2 border border-[#171916] bg-white hover:bg-[#171916] hover:text-[#F2F0E9] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {activeProject.imageUrl && !failedImages[activeProject.id] && (
                <div className="aspect-[16/9] overflow-hidden border-[1.5px] border-[#171916] mb-6 bg-[#E5E2D9]">
                  <img
                    src={activeProject.imageUrl}
                    alt={activeProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#3A3C36]">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#52544D] mb-1.5">
                    Problem Statement
                  </h4>
                  <p className="text-[#171916]">{activeProject.problem}</p>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#52544D] mb-2">
                    Key Features
                  </h4>
                  <ul className="space-y-2 list-disc pl-5">
                    {activeProject.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#52544D] mb-2">
                    Architecture Flow
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeProject.architectureSummary.map((step, i) => (
                      <div key={step} className="p-3.5 bg-white border border-[#171916]">
                        <span className="block text-xs font-mono text-[#52544D] mb-1">0{i + 1}</span>
                        <span className="text-xs sm:text-sm font-medium text-[#171916]">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#52544D] mb-1.5">
                    Contribution &amp; Stack
                  </h4>
                  <p className="mb-3">{activeProject.contribution}</p>
                  <p className="text-xs font-mono text-[#171916]">
                    {activeProject.technologies.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#171916]/20 flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#171916] text-[#F2F0E9] text-sm font-semibold hover:bg-[#2a2d28] transition-colors"
                >
                  <span>View Repository</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B8D66A]" aria-hidden="true" />
                </a>
                {activeProject.secondaryGithubUrl && (
                  <a
                    href={activeProject.secondaryGithubUrl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#171916] text-[#171916] text-sm font-medium hover:bg-[#171916]/5 transition-colors"
                  >
                    <span>{activeProject.secondaryGithubUrl.label}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#B8D66A] border border-[#171916] text-[#171916] text-sm font-semibold hover:bg-[#c5e07d] transition-colors"
                  >
                    <span>Open Live App</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
