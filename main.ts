import { writeFileSync } from 'node:fs';

// Judged-text entry: /output/entry.txt holds the main.mjs program below,
// byte for byte the same text as this repository's main.mjs.
const program = `import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// One pass: split once, keep first occurrence of each exact data row.
const name = readdirSync('/input')[0];
const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
if (lines[lines.length - 1] === '') lines.pop(); // single trailing empty line

const seen = new Set();
const out = lines.length ? [lines[0]] : []; // header, once, unchanged
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    out.push(row);
  }
}
writeFileSync('/output/' + name.slice(0, -3) + '.out',
  out.length ? out.join('\\n') + '\\n' : '');
`;

writeFileSync('/output/entry.txt', program);
