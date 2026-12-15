import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Upload } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

const HERO_KEYWORDS = [
  'Java',
  'Python',
  'C#',
  'TypeScript',
  'React',
  'Spring Boot',
  'FastAPI',
  'MySQL',
  'Generative AI',
];

const PORTRAIT_STORAGE_KEY = 'sanjivanee_portfolio_portrait_v1';

export default function Hero({ onOpenResume }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [portraitSrc, setPortraitSrc] = useState<string>(PROFILE.portraitUrl);
  const [portraitError, setPortraitError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PORTRAIT_STORAGE_KEY);
      if (saved) setPortraitSrc(saved);
    } catch {
      // Ignore storage read issues
    }
  }, []);

  const handlePortraitUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPortraitSrc(reader.result);
        setPortraitError(false);
        try {
          localStorage.setItem(PORTRAIT_STORAGE_KEY, reader.result);
        } catch {
          // Ignore quota errors
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPortrait = () => {
    setPortraitSrc(PROFILE.portraitUrl);
    setPortraitError(false);
    try {
      localStorage.removeItem(PORTRAIT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const isCustomPortrait = portraitSrc !== PROFILE.portraitUrl;

  return (
    <section id="home" className="relative bg-[#F2F0E9] text-[#171916] border-b border-[#171916] overflow-hidden">
      {/* Subtle manga screen-tone accent strip on right backdrop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 right-0 w-[38%] manga-halftone border-l border-[#171916]/10 pointer-events-none"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              {/* Anime editorial chapter marker + availability line */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono uppercase tracking-wider text-[#3A3C36] mb-6">
                <span className="inline-flex items-center justify-center px-2 py-0.5 bg-[#171916] text-[#B8D66A] font-semibold">
                  技 · 2027
                </span>
                <span>{PROFILE.availability}</span>
              </div>

              <h1
                className="font-display font-semibold tracking-[-0.025em] leading-[1.06] text-[#171916] mb-6"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 4.1rem)', textWrap: 'balance' }}
              >
                {PROFILE.headline}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#3A3C36] max-w-2xl mb-9">
                {PROFILE.intro}
              </p>

              {/* Primary CTA & Verified Resume Download */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#B8D66A] text-[#171916] border-[1.5px] border-[#171916] panel-ink-sm text-sm font-semibold hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0"
                >
                  <span>View Missions</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#171916] border-[1.5px] border-[#171916] text-sm font-semibold hover:bg-[#171916] hover:text-[#F2F0E9] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 px-2.5 py-3 text-sm font-medium text-[#3A3C36] hover:text-[#171916] underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Preview PDF</span>
                </button>
              </div>
            </div>

            {/* Secondary profile row & engineering summary strip */}
            <div className="mt-12 pt-6 border-t border-[#171916]/15 flex flex-wrap items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-6">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#171916] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#171916] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <span className="text-xs font-mono text-[#3A3C36] tabular-nums">
                B.Tech AI &amp; Data Science · CGPA {PROFILE.education.cgpa}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Manga Developer Dossier Portrait Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="bg-white border-[1.5px] border-[#171916] panel-ink">
              {/* Top Dossier Header Bar */}
              <div className="px-4 py-2.5 bg-[#171916] text-[#F2F0E9] flex items-center justify-between text-xs font-mono">
                <span className="text-[#B8D66A] font-semibold">DEVELOPER DOSSIER</span>
                <span className="tabular-nums">CLASS · 2027</span>
              </div>

              {/* Portrait Frame with Manga Corner Registration Ticks */}
              <div className="relative group w-full aspect-square bg-white p-3.5 sm:p-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#171916]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#171916]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#171916]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#171916]"
                />

                {!portraitError ? (
                  <img
                    src={portraitSrc}
                    alt={PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#171916] text-[#F2F0E9]">
                    <span className="font-display text-4xl font-semibold tracking-tight mb-2">ST</span>
                    <span className="text-xs font-mono text-[#A8A69E]">{PROFILE.name}</span>
                  </div>
                )}

                {/* Replaceable portrait control */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePortraitUpload}
                    className="sr-only"
                    aria-label="Upload replacement portrait photo"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#171916] text-[#F2F0E9] text-xs font-medium hover:bg-[#2a2d28] transition-colors cursor-pointer"
                  >
                    <Upload className="w-3 h-3 text-[#B8D66A]" aria-hidden="true" />
                    <span>Replace Photo</span>
                  </button>
                  {isCustomPortrait && (
                    <button
                      type="button"
                      onClick={handleResetPortrait}
                      className="px-2.5 py-1.5 bg-[#F2F0E9] text-[#171916] text-xs font-medium border border-[#171916] hover:bg-white transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Bottom Dossier Spec Bar */}
              <div className="px-4 py-3 border-t border-[#171916] bg-[#F2F0E9] grid grid-cols-2 gap-3 text-xs font-mono">
                <div>
                  <span className="block text-[#52544D] uppercase text-[11px]">Focus</span>
                  <span className="font-semibold text-[#171916]">Full-Stack · AI</span>
                </div>
                <div className="text-right">
                  <span className="block text-[#52544D] uppercase text-[11px]">Base</span>
                  <span className="font-semibold text-[#171916]">{PROFILE.location}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Selected Engineering Keywords Strip */}
      <div className="relative border-t border-[#171916] bg-[#171916] text-[#F2F0E9]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-[#B8D66A]">
            技 · Core Arsenal
          </span>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-medium text-[#F2F0E9]">
            {HERO_KEYWORDS.map((word, idx) => (
              <span key={word} className="inline-flex items-center gap-4">
                <span>{word}</span>
                {idx < HERO_KEYWORDS.length - 1 && (
                  <span aria-hidden="true" className="text-[#A8A69E]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
