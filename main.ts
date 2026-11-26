import { mkdirSync, writeFileSync } from 'node:fs';

const label: string =
  'Kitchen sponge, c. 2024. Yellow foam brick kept damp by a sink for 11 weeks to cultivate 54 billion bacteria, which humans then smeared across every dinner plate to render it sanitary.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', label, 'utf8');
