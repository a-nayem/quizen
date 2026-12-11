#!/usr/bin/env node
/** Anti-template audit report:  node scripts/audit-quality.js [<cell>] [--json]   (rules in vault/lib/audit.js; check-cell enforces FAIL) */
const fs = require('fs');
const path = require('path');
const { loadSpecs, PARTS_DIR } = require('../vault/lib/spec');
const { auditCell } = require('../vault/lib/audit');

const args = process.argv.slice(2);
const want = args.find((a) => !a.startsWith('--'));
const listBad = args.includes('--bad');
const rows = [];
loadSpecs().forEach((s) => s.cells.forEach((c) => {
  const name = c.file.replace('.json', '');
  if ((want && name !== want) || !fs.existsSync(path.join(PARTS_DIR, c.file))) return;
  rows.push({ seg: s.id, cell: name, ...auditCell(s, c, JSON.parse(fs.readFileSync(path.join(PARTS_DIR, c.file), 'utf8'))) });
}));
if (listBad && want) {
  const { cellQuestions, badQuestions } = require('../vault/lib/audit');
  const spec = loadSpecs().find((x) => x.cells.some((c) => c.file === `${want}.json`));
  const cell = spec.cells.find((c) => c.file === `${want}.json`);
  const bad = badQuestions(JSON.parse(fs.readFileSync(path.join(PARTS_DIR, cell.file), 'utf8')));
  bad.forEach((b) => console.log(`${b.id}  ${b.reasons.join('; ')}`));
  console.log(`\n${bad.length} of 100 questions need rewriting in ${want}`);
  process.exit(0);
}
if (args.includes('--json')) { console.log(JSON.stringify(rows, null, 1)); process.exit(0); }
rows.filter((r) => want || r.level !== 'OK').forEach((r) => console.log(`${r.level.padEnd(4)} ${r.cell.padEnd(22)} dupQ ${String(r.dupQ).padStart(3)} boiler ${r.boiler.toFixed(2)} optUniq ${r.optUniq.toFixed(2)} ansUniq ${r.ansUniq.toFixed(2)} optMax ${String(r.optMax).padStart(3)} openUniq ${r.openUniq.toFixed(2)} badQ ${r.badQ} optDup ${r.optDup}${want ? '\n  ' + r.why.join('\n  ') : ''}`));
console.log('\nsegment            OK  WARN  FAIL');
[...new Set(rows.map((r) => r.seg))].forEach((g) => { const x = rows.filter((r) => r.seg === g); const n = (l) => String(x.filter((r) => r.level === l).length); console.log(`${g.padEnd(16)} ${n('OK').padStart(4)} ${n('WARN').padStart(5)} ${n('FAIL').padStart(5)}`); });
const f = rows.filter((r) => r.level === 'FAIL').length;
console.log(`\nTOTAL ${rows.length} cells: ${rows.filter((r) => r.level === 'OK').length} OK, ${rows.filter((r) => r.level === 'WARN').length} WARN, ${f} FAIL`);
process.exit(f ? 1 : 0);
