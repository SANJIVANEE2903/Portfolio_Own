import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="no-print bg-[#171916] text-[#A8A69E] border-t border-[#A8A69E]/15">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-base font-semibold text-[#F2F0E9]">{PROFILE.name}</p>
          <p className="text-xs font-mono mt-1">
            © {new Date().getFullYear()} {PROFILE.name} · B.Tech AI &amp; Data Science (2027)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-medium">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#F2F0E9] hover:text-[#B8D66A] transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#F2F0E9] hover:text-[#B8D66A] transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[#F2F0E9] hover:text-[#B8D66A] transition-colors"
          >
            {PROFILE.email}
          </a>
          <a
            href="#home"
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1 text-[#A8A69E] hover:text-[#F2F0E9] transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
