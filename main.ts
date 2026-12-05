import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(
  out + '/entry.txt',
  'By Q4 2027, US-listed Bitcoin miners book over 2x more 10-Q revenue from AI compute leases than from Bitcoin mining, cutting their global hashrate share below 18%.'
);
