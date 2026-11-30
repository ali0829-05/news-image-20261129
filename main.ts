import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Read the approved PNG relative to the entrypoint so the working directory is irrelevant.
const sourceImage = new URL('./entry.png', import.meta.url);
const imageBytes = readFileSync(sourceImage);
if (imageBytes.length === 0 || imageBytes.length > 1_048_576) {
  throw new Error('The bundled PNG must be nonempty and at most 1 MiB.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.png'), imageBytes);
