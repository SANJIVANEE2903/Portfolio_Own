import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CERTIFICATIONS, EXPERIENCE_TIMELINE } from '../data/portfolioData';

export default function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="bg-[#F2F0E9] text-[#171916] py-20 lg:py-28 border-b border-[#171916]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#52544D] mb-3">
                04 · 道 · The Path
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#171916] mb-4">
                Academic foundation &amp; practical arcs.
              </h2>
              <p className="text-sm sm:text-base text-[#3A3C36] leading-relaxed">
                Verified education, internship responsibilities, student association leadership, and
                technical certifications.
              </p>
            </div>
          </div>

          {/* Right Vertical Story Arc Timeline + Certifications */}
          <div className="lg:col-span-8 space-y-14">
            <div className="relative pl-7 sm:pl-9 border-l-[1.5px] border-[#171916] space-y-12">
              {EXPERIENCE_TIMELINE.map((item) => (
                <motion.article
                  key={item.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pb-10 border-b border-[#171916]/15 last:border-b-0 last:pb-0"
                >
                  {/* Sharp diamond manga arc marker */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[34px] sm:-left-[42px] top-1.5 w-3 h-3 bg-[#B8D66A] border-[1.5px] border-[#171916] rotate-45"
                  />

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#52544D] mb-2">
                    <span className="px-2 py-0.5 bg-[#171916] text-[#B8D66A] font-semibold uppercase">
                      {item.arcLabel}
                    </span>
                    <span className="tabular-nums text-[#171916] font-medium">{item.period}</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#171916] mb-1">
                    {item.role}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[#3A3C36] mb-4">
                    {item.organization}
                  </p>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#3A3C36] mb-4">
                    {item.summary}
                  </p>

                  <ul className="space-y-1.5 text-sm text-[#3A3C36] list-disc pl-4 marker:text-[#171916]">
                    {item.highlights.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>

                  {item.verifiedRepoUrl && (
                    <div className="mt-4">
                      <a
                        href={item.verifiedRepoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#171916] hover:underline underline-offset-4"
                      >
                        <span>View Verified Repository</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>

            {/* Verified Certifications & Achievements */}
            <div className="bg-white border-[1.5px] border-[#171916] panel-ink-sm p-6 sm:p-8">
              <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#52544D] mb-5">
                Certifications &amp; Achievements
              </h3>
              <div className="divide-y divide-[#171916]/15 border-t border-[#171916]/15">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold text-sm sm:text-base text-[#171916]">{cert.title}</p>
                      <p className="text-xs text-[#52544D]">{cert.issuer}</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#171916] tabular-nums shrink-0">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
