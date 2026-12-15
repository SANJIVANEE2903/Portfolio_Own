import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative bg-[#171916] text-[#F2F0E9] py-20 lg:py-28 border-b border-[#A8A69E]/20 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-0 left-0 w-72 h-72 manga-halftone-dark opacity-70 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16"
        >
          {/* Left Column: Section Kicker & Manga Character Ledger */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#B8D66A] mb-3">
                01 · 自己紹介 · Origin
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                Engineering grounded in fundamentals.
              </h2>
            </div>

            <dl className="bg-[#1D201C] border border-[#B8D66A]/60 panel-ink-lime p-6 divide-y divide-[#A8A69E]/20 text-sm">
              <div className="pb-4 grid grid-cols-3 gap-4">
                <dt className="text-[#A8A69E] font-mono text-xs uppercase tracking-wider">Degree</dt>
                <dd className="col-span-2 text-[#F2F0E9] font-medium">{PROFILE.education.degree}</dd>
              </div>
              <div className="py-4 grid grid-cols-3 gap-4">
                <dt className="text-[#A8A69E] font-mono text-xs uppercase tracking-wider">Institute</dt>
                <dd className="col-span-2 text-[#F2F0E9]">{PROFILE.education.institution}</dd>
              </div>
              <div className="py-4 grid grid-cols-3 gap-4">
                <dt className="text-[#A8A69E] font-mono text-xs uppercase tracking-wider">Graduation</dt>
                <dd className="col-span-2 text-[#B8D66A] font-mono tabular-nums font-semibold">
                  {PROFILE.education.graduationYear} · CGPA {PROFILE.education.cgpa}
                </dd>
              </div>
              <div className="pt-4 grid grid-cols-3 gap-4">
                <dt className="text-[#A8A69E] font-mono text-xs uppercase tracking-wider">Location</dt>
                <dd className="col-span-2 text-[#F2F0E9]">{PROFILE.location}</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Narrative & Engineering Principles */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] text-[#E3E1DA]">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="border-t border-[#A8A69E]/25 divide-y divide-[#A8A69E]/20">
              {PROFILE.principles.map((item) => (
                <div key={item.label} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6">
                  <span className="sm:col-span-4 text-xs font-mono uppercase tracking-wider text-[#B8D66A]">
                    {item.label}
                  </span>
                  <span className="sm:col-span-8 text-sm sm:text-base text-[#F2F0E9] leading-relaxed">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
