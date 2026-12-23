// node tools/setup.mjs, once after downloading: puts the command, the agents and the guard at the door where your agent app looks for them.
// What it writes stays on this computer and never becomes part of the repository.
import fs from 'node:fs'; import path from 'node:path'; import { ROOT, keepClean } from './lib.mjs';
const home = path.join(ROOT, '.claude'); fs.rmSync(path.join(home, 'agents'), { recursive: true, force: true }); fs.rmSync(path.join(home, 'commands'), { recursive: true, force: true });
for (const d of ['agents', 'commands']) fs.cpSync(path.join(ROOT, 'studio', d), path.join(home, d), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'AGENTS.md'), path.join(home, 'CLAUDE.md'));
fs.writeFileSync(path.join(home, 'settings.json'), JSON.stringify({ includeCoAuthoredBy: false, attribution: { commit: '', pr: '' }, hooks: { PreToolUse: [{ matcher: 'Read|Grep|Glob|Bash|PowerShell|Edit|Write|NotebookEdit|WebFetch', hooks: [{ type: 'command', command: 'node "$CLAUDE_PROJECT_DIR/tools/door.mjs"' }] }] } }, null, 2) + '\n');
keepClean(ROOT); console.log('Ready. Open your agent in this folder and type: /website <the thing>, effort <1 to 5>');
