#!/usr/bin/env node
/**
 * Validates one cell (100 questions):  node scripts/check-cell.js <cell>
 * <cell> = <bankKey>-<tier>-<chunk>, e.g. ds-java-easy-1, db-hard-1, math-superhard-3
 * Reads the rules from vault/04-segments/<segment>/data.js. Exit code 1 on any problem.
 */
const { loadSpecs } = require('../vault/lib/spec');
const { checkCell } = require('../vault/lib/check');

const arg = process.argv[2];
if (!arg) { console.error('usage: check-cell.js <bankKey>-<tier>-<chunk>   e.g. ds-java-easy-1'); process.exit(2); }
const file = arg.replace(/\.json$/, '') + '.json';
let found = null;
loadSpecs().forEach((s) => s.cells.forEach((c) => { if (c.file === file) found = { s, c }; }));
if (!found) { console.error(`unknown cell "${arg}". Run: node scripts/vault-status.js to list valid cells.`); process.exit(2); }
const r = checkCell(found.s, found.c);
if (r.ok) { console.log(`OK ${arg}: ${r.summary}`); process.exit(0); }
console.log(`FAIL ${arg}: ${r.errors.length} problem(s)`);
r.errors.slice(0, 60).forEach((e) => console.log('  ' + e));
process.exit(1);
