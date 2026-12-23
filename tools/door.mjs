// Runs before tool calls in this folder. Keeps locked-notes/ closed until the current site is decided and judged (tools/unlock.mjs),
// and afterwards open only for the sub-agent "notes-reader". Only idea-critic writes VERDICT.md. It sends nothing and changes nothing.
// It stops the common ways in and honest accidents. It can't stop an agent that is determined to cheat.
import path from 'node:path'; import { ROOT, ROOM, isOpen } from './lib.mjs';
let raw = ''; for await (const c of process.stdin) raw += c; let e; try { e = JSON.parse(raw); } catch { process.exit(0); }
const i = e.tool_input || {}, tool = e.tool_name || '', who = String(e.agent_type || '').split(':').pop(), cwd = e.cwd || ROOT, stop = t => { console.error(t); process.exit(2); };
const shell = tool === 'Bash' || tool === 'PowerShell', low = s => process.platform === 'linux' ? s : s.toLowerCase(), room = low(path.join(ROOT, ROOM));
const inRoom = f => { if (!f) return false; const a = low(path.resolve(cwd, String(f).replace(/^\/([a-z])\//i, process.platform === 'win32' ? '$1:/' : '/$1/'))); return a === room || a.startsWith(room + path.sep); };
const base = f => path.basename(String(f || '').replace(/\\/g, '/'));
let hit = false;
if (shell) {
  const c = String(i.command || '').replace(/\bgit\b[^&|;\n]*\bcommit\b[^&|;\n]*/g, ''); if (/\.unlocked\b/.test(c)) stop('.unlocked is written by tools/unlock.mjs and by nobody else.');
  if (/VERDICT\.md/.test(c) && /(>|\btee\b|\bcp\b|\bmv\b|\bsed\b[^|;]*-i|Set-Content|Out-File|Copy-Item|Move-Item|writeFile|open\()/.test(c) && who !== 'idea-critic') stop('VERDICT.md is written by the sub-agent idea-critic, never by the director or a maker.');
  const atRoot = low(path.resolve(cwd)) === low(ROOT), wild = c.split(/[\s"'`=(){},;|&<>]+/).some(w => { const m = w.replace(/\\/g, '/').replace(/^\.\//, '').match(/^([^/]*[*?[][^/]*)\//); return m && new RegExp('^' + m[1].replace(/[.+^$()|{}]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.').replace(/\[!/g, '[^') + '$').test(ROOM); });
  const deep = /\b(grep|egrep)\b[^|;&\n]*\s(-[a-zA-Z]*[rR][a-zA-Z]*|--recursive)\b[^|;&\n]*(\s\.\/?|\s\*)\s*($|[|;&\n])/.test(c) || /\brg\b[^|;&\n]*(--no-ignore|-u+\b)/.test(c);
  hit = c.includes(ROOM) || atRoot && (wild || deep);
} else if (tool === 'WebFetch') hit = String(i.url || '').includes('/' + ROOM);
else hit = inRoom(i.file_path) || inRoom(i.notebook_path) || inRoom(i.path) || [i.pattern, i.glob].some(p => tool === 'Glob' && p && (String(p).includes(ROOM) || inRoom(path.join(String(i.path || '.'), String(p).split(/[*?[{]/)[0] || '.')))) || tool === 'Grep' && String(i.glob || '').includes(ROOM);
if (/^(Edit|Write|NotebookEdit)$/.test(tool)) { if (base(i.file_path) === '.unlocked') stop('.unlocked is written by tools/unlock.mjs and by nobody else.'); if (base(i.file_path) === 'VERDICT.md' && who !== 'idea-critic') stop('VERDICT.md is written by the sub-agent idea-critic, never by the director or a maker.'); }
if (!hit) process.exit(0);
if (!isOpen()) stop('This room is locked. First decide everything from THE THING: finish DECISION.md of this site, let idea-critic judge it, then run: node tools/unlock.mjs');
if (who !== 'notes-reader') stop('The room is open, but not for you. Send the sub-agent "notes-reader" with one task and the path of DECISION.md. It reports at most twelve lines.');
if (!/^(Read|Glob|Grep)$/.test(tool)) stop('Readers only read. New notes go into technical-notes.md of the site; tools/learn.mjs adds them at the end.');
process.exit(0);
