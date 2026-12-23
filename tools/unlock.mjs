// node tools/unlock.mjs            checks DECISION.md and VERDICT.md of the current site and opens the room for it, or says what is missing
// node tools/unlock.mjs --print    the fingerprint of the decision, for the critic
import fs from 'node:fs'; import path from 'node:path'; import { ROOT, site, current, read, parts, print, CORE } from './lib.mjs';
const n = current(), d = site(n || '-'), t = read(path.join(d, 'DECISION.md')); if (!n || !t) { console.error('No DECISION.md. Start with: node tools/new.mjs <short-name>'); process.exit(1); }
const now = print(t); if (process.argv.includes('--print')) { console.log(now); process.exit(0); }
const p = parts(t), wrong = [], bare = s => (s || '').replace(/^\s*(\d+\.|-)\s*/gm, '');
// languages that write without spaces are counted by their signs
const words = s => { const x = bare(s), dense = (x.match(/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Khmer}\p{Script=Lao}]/gu) || []).length; return x.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length + Math.floor(dense / 2); };
const items = s => new Set((s || '').split('\n').filter(l => /^\s*(\d+\.|-)\s+\S/.test(l) && words(l) >= 2).map(l => bare(l).trim().toLowerCase())).size;
const NEED = { 'The thing in one line': 4, 'What we found out that surprised us': 15, 'The idea': 5, 'Swap test': 12, 'One-sentence test': 6, 'What the page is': 20, "Why it isn't half as much": 12, 'What it is made of': 12, 'How one enters, stays and leaves': 12, 'What one does there': 1, 'How it behaves': 8, 'How it speaks': 12, 'The moment one will remember': 12, 'Its parts': 4, 'What this page will never do': 5, 'Unlike the last ten': 1 };
for (const [k, min] of Object.entries(NEED)) { if (!(k in p)) wrong.push(`"${k}" is missing`); else if (words(p[k]) < min) wrong.push(`"${k}" is too thin`); }
const holes = [...new Set((read(path.join(ROOT, 'templates/DECISION.md')).split('\n## ').slice(1).join('\n').match(/<[^>\n]+>/g) || []))].filter(h => t.includes(h)); if (holes.length) wrong.push('not filled in yet: ' + holes.slice(0, 4).join(' '));
for (const [k, min] of [['The expected', 10], ['Ten ideas', 10], ['Five answers to "what is it?"', 5]]) if (items(p[k]) < min) wrong.push(`"${k}" has ${items(p[k])} different answers, it needs ${min}`);
const v = read(path.join(d, 'VERDICT.md')).replace(/[*_`]/g, ''), verdict = (v.match(/^\s*Verdict:\s*(\w+)/im) || [])[1] || '', about = (v.match(/^\s*For:\s*(\w+)/im) || [])[1] || '';
if (!v.trim()) wrong.push('VERDICT.md is missing: the sub-agent idea-critic writes it'); else { if (verdict.toLowerCase() !== 'passed') wrong.push('the critic has not passed it'); if (about !== now) wrong.push('the verdict is about another version of this decision: let the critic judge the present one'); if (words(v) < 30) wrong.push('the verdict gives no reasons'); }
const lock = path.join(d, '.unlocked'), before = read(lock).trim(), why = (((p['If this decision changed after unlocking'] || '').match(/Reason:\s*([\s\S]*)/) || [])[1] || '').trim(), sign = Buffer.from(why).toString('base64').slice(0, 60);
if (before && before.split('\n').pop().split(' ')[0] !== now) { if (words(why) < 8 || /^none\b/i.test(why)) wrong.push('the decision has changed since the room was opened: write down what about THE THING made you change it'); else if (before.split('\n').some(l => l.split(' ')[2] === sign)) wrong.push('this change needs a reason of its own'); }
if (wrong.length) { console.error('The room stays locked.\n- ' + wrong.join('\n- ')); process.exit(1); }
if (!before || before.split('\n').pop().split(' ')[0] !== now) fs.writeFileSync(lock, (before ? before + '\n' : '') + `${now} ${new Date().toISOString()} ${sign}\n`);
console.log(`Open for sites/${n}. The director stays outside: one notes-reader per task, at most twelve lines each.\nChanging ${CORE.map(k => '"' + k + '"').join(', ')} locks it again.`);
