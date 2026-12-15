import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const GITHUB_USERNAME = 'SANJIVANEE2903';
const CACHE_TTL_MS = 15 * 60 * 1000;

interface ContributionDay {
  date: string;
  level: number;
}

interface GitHubCache {
  fetchedAt: number;
  publicRepos: number;
  totalContributions: number;
  contributions: ContributionDay[];
}

function loadFallbackContributions(): ContributionDay[] {
  try {
    const filePath = path.join(__dirname, 'src', 'data', 'githubContributions.json');
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

let githubCache: GitHubCache = {
  fetchedAt: 0,
  publicRepos: 41,
  totalContributions: 185,
  contributions: loadFallbackContributions(),
};

async function fetchLiveGitHubSummary(): Promise<GitHubCache> {
  const now = Date.now();
  if (now - githubCache.fetchedAt < CACHE_TTL_MS && githubCache.contributions.length > 0) {
    return githubCache;
  }

  let publicRepos = githubCache.publicRepos;
  let totalContributions = githubCache.totalContributions;
  let contributions = githubCache.contributions;

  try {
    const profileRes = await fetch(`https://github.com/${GITHUB_USERNAME}?tab=repositories`, {
      headers: { 'User-Agent': 'portfolio-server' },
    });
    if (profileRes.ok) {
      const html = await profileRes.text();
      const repoCounter = html.match(/Repositories\s*<span[^>]*class="[^"]*Counter[^"]*"[^>]*>(\d+)<\/span>/i);
      if (repoCounter) {
        publicRepos = Number(repoCounter[1]);
      }
    }

    const contribRes = await fetch(`https://github.com/users/${GITHUB_USERNAME}/contributions`, {
      headers: { 'User-Agent': 'portfolio-server' },
    });
    if (contribRes.ok) {
      const html = await contribRes.text();
      const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
      if (totalMatch) {
        totalContributions = Number(totalMatch[1].replace(/,/g, ''));
      }
      const parsedDays = [...html.matchAll(/data-date="([^"]+)"[^>]*data-level="(\d+)"/g)]
        .map((m) => ({ date: m[1], level: Number(m[2]) }))
        .sort((a, b) => a.date.localeCompare(b.date));
      if (parsedDays.length > 0) {
        contributions = parsedDays;
      }
    }

    githubCache = {
      fetchedAt: now,
      publicRepos,
      totalContributions,
      contributions,
    };
  } catch {
    // Preserve last verified snapshot on network failure
  }

  return githubCache;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/github', async (_req, res) => {
    const summary = await fetchLiveGitHubSummary();
    res.json({
      username: GITHUB_USERNAME,
      publicRepos: summary.publicRepos,
      totalContributions: summary.totalContributions,
      contributions: summary.contributions,
    });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body ?? {};
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : 'Portfolio Inquiry';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      res.status(400).json({ error: 'Please provide a valid name (2–120 characters).' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (message.length < 10 || message.length > 4000) {
      res.status(400).json({ error: 'Message must be between 10 and 4000 characters.' });
      return;
    }

    try {
      const dataDir = path.join(__dirname, 'data');
      fs.mkdirSync(dataDir, { recursive: true });
      const inboxPath = path.join(dataDir, 'contact_inquiries.jsonl');
      const entry = JSON.stringify({
        receivedAt: new Date().toISOString(),
        name,
        email,
        subject: subject.slice(0, 200),
        message,
      });
      fs.appendFileSync(inboxPath, entry + '\n', 'utf8');
    } catch {
      // Do not fail user feedback if disk directory is read-only
    }

    res.status(200).json({
      ok: true,
      message: `Thank you, ${name}. Your inquiry has been received — I will reply to ${email} shortly.`,
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer();
