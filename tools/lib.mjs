import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), ROOM = 'locked-notes';
export const read = f => { try { return fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n'); } catch { return ''; } };
export const current = () => read(path.join(ROOT, '.current')).trim(), site = n => path.join(ROOT, 'sites', n), goodName = n => /^[a-z0-9][a-z0-9-]{0,40}$/.test(n || '');
export const parts = t => Object.fromEntries(t.split(/\n## /).slice(1).map(p => { const i = p.indexOf('\n'); return [p.slice(0, i < 0 ? undefined : i).trim(), i < 0 ? '' : p.slice(i + 1).trim()]; }));
// What counts as "the decision". Small corrections elsewhere don't lock the room again.
export const CORE = ['The idea', 'What the page is', 'What it is made of', 'How one enters, stays and leaves', 'How it behaves', 'The moment one will remember'];
export const print = t => { const p = parts(t); return createHash('sha256').update(CORE.map(k => (p[k] || '').replace(/\s+/g, ' ')).join('\n')).digest('hex').slice(0, 12); };
// Open only for a site that was unlocked and whose decision is still the same one.
export const isOpen = () => { const n = current(); if (!goodName(n)) return false; const last = read(path.join(site(n), '.unlocked')).trim().split('\n').pop(); return !!last && last.split(' ')[0] === print(read(path.join(site(n), 'DECISION.md'))); };
// The history of a project names its owner and nobody else: folders an agent app makes for itself stay out of it, and lines in which a tool signs a commit are taken out.
export const keepClean = dir => { const g = path.join(dir, '.git'); if (!fs.existsSync(path.join(g, 'info')) && !fs.existsSync(path.join(g, 'hooks'))) return false;
  fs.mkdirSync(path.join(g, 'info'), { recursive: true }); fs.mkdirSync(path.join(g, 'hooks'), { recursive: true }); const ex = path.join(g, 'info/exclude'), have = read(ex), add = ['.claude/', 'CLAUDE.md', 'CLAUDE.local.md', '.mcp.json'].filter(l => !have.split('\n').includes(l)); if (add.length) fs.writeFileSync(ex, have.trimEnd() + '\n' + add.join('\n') + '\n');
  const h = path.join(g, 'hooks/commit-msg'); if (!fs.existsSync(h)) fs.writeFileSync(h, `#!/bin/sh\nsed -i.old -E -e '/^[Cc]o-[Aa]uthored-[Bb]y:.*<noreply@[^>]*>/d' -e '/[Gg]enerated (with|by) \\[/d' "$1" && rm -f "$1.old"\n`, { mode: 0o755 }); return true; };
