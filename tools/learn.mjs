// node tools/learn.mjs: at the end of a job, sites/<name>/technical-notes.md moves into the locked room.
// The first line is its title and says when it applies: "# If ...". Read it first, there, and take out everything about the thing itself: what goes in is public.
import fs from 'node:fs'; import path from 'node:path'; import { ROOT, ROOM, site, current, read } from './lib.mjs';
const n = current(), f = path.join(site(n || '-'), 'technical-notes.md'), t = read(f).trim(), title = (t.match(/^# (If .{3,90})$/m) || [])[1]; if (!t) { console.log('No technical-notes.md in this site: nothing to add.'); process.exit(0); }
if (!title) { console.error('The first line has to be a title that says when these notes apply: "# If ..."'); process.exit(1); }
const room = path.join(ROOT, ROOM), no = String(Math.max(...fs.readdirSync(room).map(x => parseInt(x) || 0)) + 1).padStart(2, '0'), index = path.join(room, '00.md'), lines = read(index).trimEnd().split('\n'), at = lines.findLastIndex(l => l.startsWith('- `'));
fs.writeFileSync(path.join(room, no + '.md'), t + '\n'); lines.splice(at + 1, 0, `- \`${no}.md\`: ${title}`); fs.writeFileSync(index, lines.join('\n') + '\n'); fs.renameSync(f, f.replace(/\.md$/, '.taken.md')); console.log(`Added as number ${no}, and to the index.`);
