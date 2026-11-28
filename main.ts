// DealBeacon — the hand-in program for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// The site itself is plain static files under app/ (opened at app/index.html, no build
// step, no network at runtime: every deal links out to its own store). This program's
// only job is to stage that site for the judge: copy app/ and screenshots/ from beside
// this file into /output, then write /output/dossier.json — the summary the judge
// reads (screenshots, first-load files and bytes, and the source) — using the vendored
// make.fun library. vendor/makefun-frontend.ts must stay untouched: the scorer
// requires dossier.json to be byte for byte what its own copy of that file writes.
//
// Run it outside the grader's container with MAKEFUN_OUTPUT_DIR standing in for
// /output, e.g. `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

/** Where the site lives and where the hand-in goes. */
interface HandIn {
  /** The directory holding this file, app/ and screenshots/. */
  root: string;
  /** The output directory (the grader's /output, or MAKEFUN_OUTPUT_DIR outside it). */
  out: string;
}

/** The caps the scorer's gate.json applies to the dossier (only text_max_bytes shapes
 *  the bytes; the rest refuse an entry the scorer would refuse). */
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

/** Resolve the two directories from this file's location and the environment. */
function handInPaths(): HandIn {
  return {
    root: fileURLToPath(new URL('.', import.meta.url)),
    out: process.env.MAKEFUN_OUTPUT_DIR ?? '/output',
  };
}

/** Copy one directory tree, creating the destination first. */
function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

/** Stage the site: app/ and screenshots/ into the output directory. */
function stageSite({ root, out }: HandIn): void {
  copyTree(join(root, 'app'), join(out, 'app'));
  const shotsIn = join(root, 'screenshots');
  const shotsOut = join(out, 'screenshots');
  // The output always holds a screenshots/ directory, even when the source has
  // none yet (a fresh checkout before the shots are taken).
  if (existsSync(shotsIn)) copyTree(shotsIn, shotsOut);
  else mkdirSync(shotsOut, { recursive: true });
}

/** Write the dossier the judge reads, from the staged output directory. */
function writeDossier({ out }: HandIn): void {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, DOSSIER_CAPS));
}

const paths = handInPaths();
mkdirSync(paths.out, { recursive: true });
stageSite(paths);
writeDossier(paths);
