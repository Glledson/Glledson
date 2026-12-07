// Gera assets/stats.svg a partir da API do GitHub.
// Usa o mesmo visual do header: fundo #0b1120, monospace, ciano/verde-limao.
// Roda no GitHub Actions (GITHUB_TOKEN) ou local (GITHUB_TOKEN=$(gh auth token)).

import { writeFileSync, mkdirSync } from "node:fs";

const LOGIN = process.env.PROFILE_LOGIN || "Glledson";
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

const svgEsc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const QUERY = `
query($login: String!) {
  user(login: $login) {
    followers { totalCount }
    repositories(privacy: PUBLIC, ownerAffiliations: OWNER, first: 1) { totalCount }
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      totalIssueContributions
      totalRepositoryContributions
      restrictedContributionsCount
      contributionCalendar {
        totalContributions
        weeks { contributionDays { contributionCount date } }
      }
    }
  }
}`;

async function graphql(query, variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `bearer ${TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "profile-stats-generator",
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`GraphQL ${res.status}: ${await res.text()}`);
  const json = await res.json();
  if (json.errors) throw new Error(`GraphQL: ${JSON.stringify(json.errors)}`);
  return json.data;
}

// Top languages / stars via REST (repos públicos do perfil)
async function rest(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Authorization: `bearer ${TOKEN}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "profile-stats-generator",
    },
  });
  if (!res.ok) throw new Error(`REST ${path} ${res.status}`);
  return res.json();
}

const nf = new Intl.NumberFormat("pt-BR");
const compact = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace(".", ",")}k` : nf.format(n));

function cellColor(count, max) {
  if (!count) return "#101b2e";
  if (!max) return "#22d3ee";
  const r = count / max;
  if (r < 0.25) return "#0e3b4a";
  if (r < 0.5) return "#11657a";
  if (r < 0.8) return "#22d3ee";
  return "#a3e635";
}

function buildSvg(d) {
  const cal = d.contributionsCollection.contributionCalendar;
  const days = cal.weeks.flatMap((w) => w.contributionDays);
  const max = Math.max(1, ...days.map((x) => x.contributionCount));

  const CELL = 10;
  const GAP = 2.5;
  const heatX = 28;
  const heatY = 112;
  const cols = cal.weeks.length;

  const heat = cal.weeks
    .map((week, wi) =>
      week.contributionDays
        .map((day, di) => {
          const x = heatX + wi * (CELL + GAP);
          const y = heatY + di * (CELL + GAP);
          const fill = cellColor(day.contributionCount, max);
          const label = `${day.date}: ${day.contributionCount} contribuiç${day.contributionCount === 1 ? "ão" : "ões"}`;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${CELL}" height="${CELL}" rx="2" fill="${fill}" opacity="${day.contributionCount ? 1 : 0.55}"><title>${svgEsc(label)}</title></rect>`;
        })
        .join(""),
    )
    .join("");

  const stats = [
    ["COMMITS", compact(d.contributionsCollection.totalCommitContributions)],
    ["PULL REQUESTS", compact(d.contributionsCollection.totalPullRequestContributions)],
    ["ISSUES", compact(d.contributionsCollection.totalIssueContributions)],
    ["REPOS PÚBLICOS", compact(d.repositories.totalCount)],
  ];

  const metrics = stats
    .map(([label, value], i) => {
      const x = 28 + i * 172;
      return `<text x="${x}" y="72" font-size="10" letter-spacing="1.8" fill="#5f7291">${label}</text>
    <text x="${x}" y="102" font-size="27" font-weight="700" fill="url(#brand)">${value}</text>`;
    })
    .join("\n    ");

  const updated = new Date().toISOString().slice(0, 10);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="234" viewBox="0 0 880 234" role="img" aria-label="Telemetria do perfil: ${cal.totalContributions} contribuições no último ano">
  <title>Telemetria de ${svgEsc(LOGIN)}</title>
  <defs>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#22d3ee"/>
      <stop offset="60%" stop-color="#a3e635"/>
      <stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M24 0H0V24" fill="none" stroke="#16233a" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="880" height="234" rx="10" fill="#0b1120"/>
  <rect width="880" height="234" rx="10" fill="url(#grid)" opacity="0.35"/>
  <rect x="0.75" y="0.75" width="878.5" height="232.5" rx="10" fill="none" stroke="#16233a" stroke-width="1.5"/>

  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">
    <text x="28" y="34" font-size="11" letter-spacing="3" fill="#4a6a90">TELEMETRIA · ${cal.totalContributions} CONTRIBUIÇÕES / 12 MESES</text>
    <text x="852" y="34" text-anchor="end" font-size="10" letter-spacing="1.4" fill="#3f9f7a">● ${updated}</text>

    ${metrics}

    ${heat}

    <text x="28" y="222" font-size="9.5" letter-spacing="1.6" fill="#3a5570">ÚLTIMO ANO · ${cols} SEMANAS</text>
  </g>
</svg>
`;
}

async function main() {
  if (!TOKEN) throw new Error("Defina GITHUB_TOKEN (ou GH_TOKEN)");

  const data = await graphql(QUERY, { login: LOGIN });
  const user = data.user;

  // dados complementares: línguas e estrelas dos repositórios públicos
  const repos = await rest(`/users/${LOGIN}/repos?per_page=100&type=owner&sort=pushed`);
  const publicRepos = repos.filter((r) => !r.fork);
  const stars = publicRepos.reduce((a, r) => a + (r.stargazers_count || 0), 0);

  const langs = {};
  for (const r of publicRepos) if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
  const topLangs = Object.entries(langs)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k, v]) => `${k} ${v}`)
    .join("  ·  ");

  const svg = buildSvg(user).replace(
    "</g>\n</svg>",
    `  <text x="852" y="222" text-anchor="end" font-size="9.5" letter-spacing="1.4" fill="#3a5570">★ ${stars}  ·  ${svgEsc(topLangs || "—")}</text>\n  </g>\n</svg>`,
  );

  mkdirSync("assets", { recursive: true });
  writeFileSync("assets/stats.svg", svg, "utf8");
  console.log(
    `stats.svg ok — commits ${user.contributionsCollection.totalCommitContributions}, ` +
      `contribuições ${user.contributionsCollection.contributionCalendar.totalContributions}, ` +
      `repos ${user.repositories.totalCount}, estrelas ${stars}`,
  );
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
