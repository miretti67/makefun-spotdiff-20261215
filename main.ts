import { cpSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const here = import.meta.dirname;
const images: string[] = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
mkdirSync(join(destination, 'screenshots'), {recursive: true});
cpSync(join(here, 'game'), join(destination, 'game'), {recursive: true});
for (const filename of images) {
  cpSync(join(here, 'screenshots', filename), join(destination, 'screenshots', filename));
}
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
  screenshots: {max: 4, max_bytes: 262144}
});
writeFileSync(join(destination, 'dossier.json'), dossier);
