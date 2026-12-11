import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';
const GITHUB_USER = 'SRIYANSRAJ';

let githubCache = {
  data: null,
  expiresAt: 0,
};

async function fetchGitHubProfile() {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      headers: { 'User-Agent': 'sriyansraj-portfolio' },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return {
      publicRepos: Number(json.public_repos) || 0,
      followers: Number(json.followers) || 0,
    };
  } catch {
    return null;
  }
}

async function fetchContributionsFromJsonApi() {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`,
    { headers: { 'User-Agent': 'sriyansraj-portfolio' } }
  );
  if (!res.ok) throw new Error('JSON contributions API error');
  const json = await res.json();
  if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
    throw new Error('Empty contributions list');
  }
  return json.contributions.map((entry) => ({
    date: String(entry.date),
    count: Number(entry.count) || 0,
    level: Math.min(4, Math.max(0, Number(entry.level) || 0)),
  }));
}

async function fetchContributionsFromGitHubHtml() {
  const res = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
    headers: { 'User-Agent': 'sriyansraj-portfolio' },
  });
  if (!res.ok) throw new Error('GitHub contributions HTML error');
  const html = await res.text();

  const tooltipCounts = new Map();
  const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tipMatch;
  while ((tipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tipMatch[1];
    const text = tipMatch[2].trim();
    const numMatch = text.match(/^(\d+)\s+contribution/);
    tooltipCounts.set(id, numMatch ? Number(numMatch[1]) : 0);
  }

  const days = [];
  const tdRegex = /<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*id="([^"]+)"[^>]*data-level="([0-4])"[^>]*>/g;
  let tdMatch;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const date = tdMatch[1];
    const id = tdMatch[2];
    const level = Number(tdMatch[3]) || 0;
    const count = tooltipCounts.get(id) ?? (level > 0 ? level : 0);
    days.push({ date, count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length === 0) throw new Error('No contribution cells parsed');
  return days;
}

app.get('/api/github/activity', async (req, res) => {
  const now = Date.now();
  if (githubCache.data && now < githubCache.expiresAt) {
    return res.json(githubCache.data);
  }

  try {
    const [profile, contributions] = await Promise.all([
      fetchGitHubProfile(),
      fetchContributionsFromJsonApi().catch(() => fetchContributionsFromGitHubHtml()),
    ]);

    const payload = {
      username: GITHUB_USER,
      profile,
      contributions,
    };

    githubCache = {
      data: payload,
      expiresAt: now + 15 * 60 * 1000,
    };

    return res.json(payload);
  } catch (err) {
    try {
      const fallbackPath = path.join(__dirname, 'github-activity.json');
      if (fs.existsSync(fallbackPath)) {
        const raw = fs.readFileSync(fallbackPath, 'utf8');
        const fallbackData = JSON.parse(raw);
        return res.json(fallbackData);
      }
    } catch {
      // quiet fallback failure
    }
    return res.status(502).json({ error: 'Unable to fetch GitHub contributions' });
  }
});

app.use((req, res, next) => {
  const blocked = ['/server.js', '/package.json', '/package-lock.json', '/metadata.json'];
  if (blocked.includes(req.path)) {
    return res.status(404).send('Not found');
  }
  next();
});

app.use(express.static(__dirname, { index: 'index.html', dotfiles: 'ignore' }));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
