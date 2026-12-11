/** Three ordinary ingredients become a bistro supper through browned-butter basting. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'Sear skin-on chicken thighs; baste in browned salted butter until meat hits 165°F. Serve with lemon wedges: crackling skin, nutty bistro pan juices.';

const encoded = Buffer.from(line, 'utf8');
const count = Array.from(line).length;
if (
  new TextDecoder('utf-8', { fatal: true }).decode(encoded) !== line ||
  count < 1 || count > 160 ||
  line.trim() !== line || !line.trim() ||
  /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/u.test(line)
) {
  throw new Error('Entry must be valid UTF-8, 1–160 characters, one line, without control characters or surrounding whitespace.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), encoded);
console.log(`Character count: ${count}`);
console.log(line);
