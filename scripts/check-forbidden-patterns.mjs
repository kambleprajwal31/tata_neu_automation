import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Guards the project's "no hidden failures" rules. Fails the build when a forbidden pattern appears.
const roots = ['components', 'fixtures', 'pages', 'tests', 'utils', 'constants', 'test-data'];
const forbidden = [
  { pattern: /waitForTimeout\s*\(/, why: 'arbitrary sleep' },
  { pattern: /\btest\.(skip|fixme)\s*\(/, why: 'hidden test' },
  { pattern: /\.(first|last|nth)\s*\(/, why: 'positional locator' },
  { pattern: /catch\s*(\([^)]*\))?\s*\{\s*\}/, why: 'empty catch block' },
  { pattern: /waitForSelector|\$\$?\(|networkidle/, why: 'discouraged API' },
  { pattern: /force:\s*true/, why: 'forced action bypasses actionability checks' },
];

function* files(directory) {
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    if (statSync(path).isDirectory()) yield* files(path);
    else if (path.endsWith('.ts')) yield path;
  }
}

const problems = [];
for (const root of roots) {
  for (const file of files(root)) {
    readFileSync(file, 'utf8').split('\n').forEach((line, index) => {
      for (const { pattern, why } of forbidden) {
        if (pattern.test(line)) problems.push(`${file}:${index + 1} ${why}: ${line.trim()}`);
      }
    });
  }
}

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('No forbidden patterns found.');
