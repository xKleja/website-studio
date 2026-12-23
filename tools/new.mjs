// node tools/new.mjs <short-name>: a folder of its own for a new site. The room is locked for it.
import fs from 'node:fs'; import path from 'node:path'; import { spawnSync } from 'node:child_process'; import { ROOT, site, goodName, keepClean } from './lib.mjs';
const n = (process.argv[2] || '').toLowerCase(); if (!goodName(n)) { console.error('Usage: node tools/new.mjs <short-name>   (letters, digits, hyphens)'); process.exit(1); }
const d = site(n); if (fs.existsSync(d)) { console.error(`sites/${n} exists already. To go on with it: node tools/use.mjs ${n}`); process.exit(1); }
for (const x of ['src', 'material', 'tools', 'paused']) fs.mkdirSync(path.join(d, x), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'templates/DECISION.md'), path.join(d, 'DECISION.md'));
for (const [f, t] of Object.entries({ 'FACTS.md': '# Facts\n\nEach with source and year.\n', 'CREDITS.md': '# Credits\n\nAuthor, licence, address, date.\n', 'CHANGES.md': '# Changes of mind\n\nThe newest word counts.\n', 'HANDOFF.md': '# Handoff\n\nState, open points, the next three steps.\n', 'TEAM.md': '# Team\n\nWritten before somebody is sent, changed the moment something comes back. States: waiting, working, handed over, accepted, sent back.\n\n| Task | Who | Their folder | Based on | State | Where the result is |\n|---|---|---|---|---|---|\n', '.gitignore': 'node_modules/\n.unlocked\ntmp/\n# what an agent app makes for itself\n/.*/\n!/.github/\n' })) fs.writeFileSync(path.join(d, f), t);
if (spawnSync('git', ['init', '-q', d]).status !== 0) console.log('(git could not start a history here: the site has none yet)'); else keepClean(d); keepClean(ROOT);
if (!fs.existsSync(path.join(ROOT, 'PAST.md'))) fs.copyFileSync(path.join(ROOT, 'templates/PAST.md'), path.join(ROOT, 'PAST.md'));
fs.writeFileSync(path.join(ROOT, '.current'), n + '\n'); console.log(`sites/${n} is ready. The room is locked until sites/${n}/DECISION.md is finished and judged.`);
