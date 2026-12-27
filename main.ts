import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const data = readFileSync('/input/' + file, 'utf8');
const out = data.replace(/\n$/, '').split('\n').map((line) => [...line].reverse().join('')).join('\n');
writeFileSync('/output/' + file.slice(0, -2) + 'out', data ? out + '\n' : '');
