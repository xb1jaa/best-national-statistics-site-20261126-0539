// Britain in Numbers — the hand-in program (Node 22, standard library only).
//
// The site lives in app/ beside this file: plain static files a browser opens
// at app/index.html, with no build step and nothing fetched over the network.
// The screenshots in screenshots/ are real renders of that site.
//
// This program hands the entry in: it copies app/ and screenshots/ into the
// output directory and writes output/dossier.json, the summary the judge reads
// (the screenshots, the first load's files and bytes, and the site's source),
// using the vendored make.fun library. The library file itself is the kit's
// copy, unchanged: the scorer rebuilds the dossier with the same library and
// requires the two to match byte for byte.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader, MAKEFUN_OUTPUT_DIR is unset and /output is used instead.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// The caps mirror the gate: at most 4 screenshots of 256 KiB each, app/ at
// most 993 files and directories and 16 MiB in all, dossier text at most
// 160 KiB. Anything past a cap is refused here, as the scorer would refuse it.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
