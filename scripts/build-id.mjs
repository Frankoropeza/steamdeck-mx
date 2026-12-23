// Sella dist/build-id.txt con el SHA del commit para poder verificar el deploy
// (curl https://steamdeck.mx/build-id.txt debe devolver el SHA publicado).
// En Actions, deploy.yml lo sobreescribe con GITHUB_SHA; aquí sirve para builds locales.
import { execSync } from 'node:child_process';
import { writeFileSync, existsSync } from 'node:fs';

if (!existsSync('dist')) {
  console.error('✗ build-id — no existe dist/');
  process.exit(1);
}
let sha = process.env.GITHUB_SHA ?? '';
if (!sha) {
  try {
    sha = execSync('git rev-parse HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    sha = 'sin-git';
  }
}
writeFileSync('dist/build-id.txt', `${sha}\n`);
console.log(`✓ build-id — ${sha.slice(0, 12)}`);
