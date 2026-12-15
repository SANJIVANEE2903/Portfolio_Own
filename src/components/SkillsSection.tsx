import { motion, useReducedMotion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function SkillsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative bg-[#171916] text-[#F2F0E9] py-20 lg:py-28 border-b border-[#A8A69E]/20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute bottom-0 right-0 w-80 h-80 manga-halftone-dark opacity-60 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-[#A8A69E]/20">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#B8D66A] mb-3">
              03 · 呼吸 · Technical Forms
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              Tools verified across codebases.
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base text-[#A8A69E] leading-relaxed max-w-xl">
              Five core disciplines practiced across production APIs, full-stack web apps,
              relational databases, and applied machine learning pipelines.
            </p>
          </div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="divide-y divide-[#A8A69E]/20"
        >
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
            >
              <div className="md:col-span-4 flex items-center gap-4">
                <span className="w-10 h-10 flex items-center justify-center border border-[#B8D66A] bg-[#1E211C] font-display text-lg font-bold text-[#B8D66A] shrink-0">
                  {group.kanji}
                </span>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#A8A69E]">
                    {group.formTitle} · {group.index}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-white">
                    {group.category}
                  </h3>
                </div>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 text-sm font-medium text-[#F2F0E9] bg-[#20231F] border border-[#A8A69E]/30 hover:border-[#B8D66A] hover:-translate-y-0.5 transition-all tracking-wide"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
