// node tools/use.mjs <short-name>: go on with a site that exists
import fs from 'node:fs'; import path from 'node:path'; import { ROOT, site, isOpen, goodName } from './lib.mjs';
const n = process.argv[2] || '', all = path.join(ROOT, 'sites'); if (!goodName(n) || !fs.existsSync(site(n))) { console.error('No such site. There are: ' + (fs.existsSync(all) ? fs.readdirSync(all).join(', ') : 'none')); process.exit(1); }
fs.writeFileSync(path.join(ROOT, '.current'), n + '\n'); console.log(`Working on sites/${n}. The room is ${isOpen() ? 'open' : 'locked'}.`);
