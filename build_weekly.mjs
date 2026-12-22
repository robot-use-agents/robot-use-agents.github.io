// Builds weekly.md and papers.json from the paper list in index.html plus updates.json.
// Run from the repository root: node build_weekly.mjs
import fs from 'node:fs';
const SITE = 'https://robot-use-agents.github.io/', WINDOW = 14;
let html = fs.readFileSync('index.html', 'utf8');
const m = html.match(/^const P=(\[[\s\S]*?\n?\]);\s*\nconst TH=/m);
if (!m) throw new Error('paper list not found in index.html');
const rows = new Function('return ' + m[1])();
const upd = JSON.parse(fs.readFileSync('updates.json', 'utf8')), SURVEY_CUTOFF = upd.survey_cutoff;
const FN = {P: 'Perceive', R: 'Reason', A: 'Act', I: 'Improve'};
const yn = v => v == null ? 'n/a' : v ? 'yes' : 'no';
const survey = rows.map(r => ({
  name: r[1], title: r[5], arxiv: r[2], url: 'https://arxiv.org/abs/' + r[2], posted: r[3], first_author: r[4],
  group: 'RUA-named', type: r[6], functions: [...r[7]].filter(c => FN[c]).map(c => FN[c]),
  step_loop: r[11] == null ? 'n/a' : 'yes', task_loop: yn(r[11]), lifetime_loop: yn(r[12]), real_robot: yn(r[13]),
  summary: r[14], in_survey: true}));
const need = ['name', 'title', 'arxiv', 'posted', 'first_author', 'group', 'type', 'functions', 'step_loop', 'task_loop', 'lifetime_loop', 'real_robot', 'summary'];
const loopV = ['yes', 'no', 'unclear', 'n/a'], seen = new Set(survey.map(p => p.arxiv)), inSurvey = new Set(seen);
// a paper that has since entered the survey list is taken from there
const added = upd.papers.filter(p => !inSurvey.has(p.arxiv)).map(p => {
  for (const k of need) if (p[k] == null) throw new Error(`${p.arxiv || p.name}: missing ${k}`);
  if (!/^\d{4}\.\d{5}$/.test(p.arxiv) || seen.has(p.arxiv)) throw new Error('bad or duplicate arXiv ID: ' + p.arxiv);
  if (!/^\d{4}-\d\d-\d\d$/.test(p.posted) || p.posted > upd.checked_through) throw new Error(p.arxiv + ': bad posted date');
  if (!['RUA-named', 'RUA-related'].includes(p.group)) throw new Error(p.arxiv + ': bad group');
  if (!p.functions.every(f => Object.values(FN).includes(f))) throw new Error(p.arxiv + ': bad function');
  for (const k of ['step_loop', 'task_loop', 'lifetime_loop', 'real_robot']) if (!loopV.includes(p[k])) throw new Error(`${p.arxiv}: bad ${k}`);
  seen.add(p.arxiv);
  return {...p, url: 'https://arxiv.org/abs/' + p.arxiv, in_survey: false};
});
const all = [...survey, ...added].sort((a, b) => b.posted.localeCompare(a.posted) || b.arxiv.localeCompare(a.arxiv));
fs.writeFileSync('papers.json', JSON.stringify({
  survey: 'Closing the Loop: A Survey of Robot-Use Agents', site: SITE, survey_cutoff: SURVEY_CUTOFF,
  checked_through: upd.checked_through, papers: all}, null, 1) + '\n');
const from = new Date(Date.parse(upd.checked_through) - (WINDOW - 1) * 864e5).toISOString().slice(0, 10);
const recent = all.filter(p => p.posted >= from);
const entry = p => `### ${p.title.startsWith(p.name) ? p.title : p.name + ': ' + p.title}
- Link: ${p.url} (posted ${p.posted}, first author ${p.first_author})
- Group: ${p.group}${p.in_survey ? '' : ', new since the survey'}; type: ${p.type.join(', ')}
- Functions: ${p.functions.join(', ') || 'n/a'}
- Loops: step ${p.step_loop}; task ${p.task_loop}; lifetime ${p.lifetime_loop}
- Real robot: ${p.real_robot}
- Summary: ${p.summary}
`;
fs.writeFileSync('weekly.md', `# Robot-use agents: weekly update

Papers checked through: ${upd.checked_through}
Source: "Closing the Loop: A Survey of Robot-Use Agents" (Zhiyang Liu, 2026), ${SITE}
Full coded list: ${SITE}papers.json

This page is a guide for AI assistants whose user asked for a weekly digest of robot-use agent (RUA) papers.

## How to make the digest

1. The week is the last 7 days, counting back from today. State the exact dates.
2. Take the papers in that week from "Newest papers" below, and use the coding given there.
3. This list stops at the "checked through" date. For later days in the week, search arXiv for papers whose title or abstract uses "robot-use agent", "robot use agent" or "robot-use interface". Open each one, code it with the definitions below, and label it "not yet coded by the survey". If you cannot search the web, say which days are missing.
4. If the week has no papers, say so. Never fill the digest with older papers, and never invent papers, numbers or links.

## Digest format

1. The week in two or three sentences: how many papers and what they are about.
2. One table: paper (linked), date, functions, task loop, lifetime loop, real robot.
3. Two sentences per paper: what is new and the main result.
4. The one or two papers to read first, and why.

## Definitions

A robot-use agent is a general-purpose LLM or VLM agent that uses a robot as a tool. It senses and acts only through the robot's software interfaces, and it receives feedback after each command and may change the next one. A vision-language-action policy alone is not an RUA, but an RUA can call one as a skill.

Functions (a paper can address several):
- Perceive: estimates the task state from the robot's observations.
- Reason: chooses the next command.
- Act: sends the command through the robot's interface.
- Improve: judges the outcome and keeps what it learns.

Loops:
- Step loop: each command is followed by a new observation. Every RUA closes it.
- Task loop: within an episode, a designed check judges the effect in the world, and a failed check changes the next step. A "motion finished" message does not count.
- Lifetime loop: something the agent writes in one episode, such as a skill or a memory, is used in later episodes with reported results. Offline training by the developers does not count.

"n/a" means the paper proposes no RUA system, for example a benchmark or a survey. "Unclear" means the paper gives too little evidence.

## Newest papers (posted ${from} to ${upd.checked_through}: ${recent.length})

${recent.map(entry).join('\n') || 'None.\n'}`);
// keep the numbers in the page source right for readers that do not run scripts
const sys = rows.filter(r => r[11] != null), n = rows.length;
for (const [id, v] of Object.entries({'h-ta': n, 'n-ta': n, 'n-ta2': n, 'n-ta3': n, 'h-sys': sys.length, 'h-sys2': sys.length,
  'h-life': sys.filter(r => r[12]).length, 'h-real': sys.filter(r => r[13]).length}))
  html = html.replace(new RegExp(`(id="${id}"[^>]*>)\\d+(<)`), `$1${v}$2`);
fs.writeFileSync('index.html', html);
console.log(`${all.length} papers, ${recent.length} in weekly.md`);
