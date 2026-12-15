import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';
import { ContributionDay, PROFILE, SELECTED_REPOSITORIES } from '../data/portfolioData';
import initialContributions from '../data/githubContributions.json';

interface GitHubLiveSummary {
  publicRepos: number;
  totalContributions: number;
  contributions: ContributionDay[];
}

const LEVEL_COLORS: Record<number, string> = {
  0: 'bg-[#232621]',
  1: 'bg-[#465926]',
  2: 'bg-[#6F8F38]',
  3: 'bg-[#94B54F]',
  4: 'bg-[#B8D66A]',
};

export default function GitHubSection() {
  const [githubData, setGithubData] = useState<GitHubLiveSummary>({
    publicRepos: 41,
    totalContributions: 185,
    contributions: initialContributions as ContributionDay[],
  });

  useEffect(() => {
    let cancelled = false;
    fetch('/api/github')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.contributions) && data.contributions.length > 0) {
          setGithubData({
            publicRepos: typeof data.publicRepos === 'number' ? data.publicRepos : 41,
            totalContributions:
              typeof data.totalContributions === 'number' ? data.totalContributions : 185,
            contributions: data.contributions,
          });
        }
      })
      .catch(() => {
        // Keep verified fallback snapshot on network failure
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const weeks = useMemo(() => {
    const days = githubData.contributions;
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7));
    }
    return cols;
  }, [githubData.contributions]);

  return (
    <section
      id="github"
      className="bg-[#171916] text-[#F2F0E9] py-20 lg:py-28 border-b border-[#A8A69E]/20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header & Live Profile Metrics */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#A8A69E]/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#B8D66A] mb-3">
              05 · 記録 · Activity Chronicle
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
              GitHub repositories &amp; commits.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="text-left">
              <span className="block text-2xl font-display font-semibold text-white tabular-nums">
                {githubData.publicRepos}
              </span>
              <span className="text-xs font-mono text-[#A8A69E]">Public Repositories</span>
            </div>
            <div className="h-8 w-px bg-[#A8A69E]/25" aria-hidden="true" />
            <div className="text-left">
              <span className="block text-2xl font-display font-semibold text-[#B8D66A] tabular-nums">
                {githubData.totalContributions}
              </span>
              <span className="text-xs font-mono text-[#A8A69E]">Contributions (12 mo)</span>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B8D66A] text-[#171916] border border-[#171916] panel-ink-lime-sm text-sm font-semibold hover:bg-[#c5e07d] transition-colors whitespace-nowrap shrink-0"
            >
              <GitBranch className="w-4 h-4" aria-hidden="true" />
              <span>@{PROFILE.githubHandle}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Real Contribution Activity Matrix */}
        <div className="my-10 p-5 sm:p-7 bg-[#1D201C] border border-[#B8D66A]/60 panel-ink-lime">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <span className="text-xs font-mono uppercase tracking-wider text-[#F2F0E9]">
              Contribution Matrix · Past 12 Months
            </span>
            <div className="flex items-center gap-2 text-xs font-mono text-[#A8A69E]">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span key={lvl} className={`w-3 h-3 ${LEVEL_COLORS[lvl]}`} aria-hidden="true" />
              ))}
              <span>More</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-2">
            <div
              className="inline-grid grid-flow-col gap-1 min-w-full"
              role="img"
              aria-label={`GitHub contribution calendar showing ${githubData.totalContributions} contributions over the past year`}
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-1">
                  {week.map((day) => (
                    <div
                      key={day.date}
                      title={`${day.date}: Activity level ${day.level}`}
                      className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
                        LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SELECTED_REPOSITORIES.map((repo) => (
            <article
              key={repo.name}
              className="bg-[#1D201C] border border-[#A8A69E]/30 hover:border-[#B8D66A] hover:-translate-y-0.5 p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#A8A69E] mb-3">
                  <span>{repo.tag}</span>
                  <span className="text-[#B8D66A]">{repo.language}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-white mb-2">{repo.name}</h3>
                <p className="text-sm leading-relaxed text-[#C7C5BD]">{repo.description}</p>
              </div>

              <div className="pt-4 border-t border-[#A8A69E]/20 flex items-center justify-between gap-4 text-xs font-semibold">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#B8D66A] hover:underline underline-offset-4"
                >
                  <span>Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#F2F0E9] hover:underline underline-offset-4"
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href={PROFILE.githubReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2F0E9] hover:text-[#B8D66A] transition-colors"
          >
            <span>Browse all {githubData.publicRepos} repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
