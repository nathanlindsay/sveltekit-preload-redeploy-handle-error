// Simulates a redeploy: changes the text on /other so its node chunk gets a
// new hash, then rebuilds. adapter-node empties build/ first, so the old
// chunk files are removed from disk.
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const file = 'src/routes/other/+page.svelte';
const source = readFileSync(file, 'utf8');
const updated = source.replace(/Build (\d+)/, (_, n) => `Build ${Number(n) + 1}`);
if (updated === source) throw new Error(`No "Build N" text found in ${file}`);
writeFileSync(file, updated);
console.log(`Updated ${file}`);

execSync('npm run build', { stdio: 'inherit' });
