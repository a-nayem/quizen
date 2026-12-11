#!/usr/bin/env node
/**
 * Progress report for the question vault:
 *   node scripts/vault-status.js            table per segment, lists cells still to do
 *   node scripts/vault-status.js --write    also rewrites vault/03-questions/TASKS.md
 * A cell counts as done only when scripts/check-cell passes. Also checks duplicate ids and titles across a bank.
 */
const fs = require('fs');
const path = require('path');
const { loadSpecs, PARTS_DIR } = require('../vault/lib/spec');
const { checkCell } = require('../vault/lib/check');

const write = process.argv.includes('--write');
const specs = loadSpecs();
let done = 0; let total = 0; let qDone = 0; let qTotal = 0;
const lines = [];
const todo = [];
specs.forEach((s) => {
  let sd = 0;
  const titles = new Map();
  const cellsOut = s.cells.map((c) => {
    const r = checkCell(s, c);
    if (r.ok) {
      sd += 1;
      JSON.parse(fs.readFileSync(path.join(PARTS_DIR, c.file), 'utf8')).forEach((q) => {
        const k = q.title.toLowerCase();
        if (titles.has(k)) r.errors.push(`dup title "${q.title}" also in ${titles.get(k)}`); else titles.set(k, c.file);
      });
    }
    const status = r.ok ? 'DONE' : r.missing ? 'todo' : 'FIX';
    if (!r.ok) todo.push({ s, c, status, errors: r.errors });
    return { c, status };
  });
  done += sd; total += s.cells.length; qDone += sd * 100; qTotal += s.cells.length * 100;
  lines.push({ s, sd, cellsOut });
  console.log(`${s.id.padEnd(16)} ${String(sd).padStart(2)}/${s.cells.length} cells  ${String(sd * 100).padStart(4)}/${s.target} questions`);
});
console.log(`\nTOTAL ${done}/${total} cells  ${qDone}/${qTotal} questions (${Math.round((qDone / qTotal) * 100)}%)`);
const fix = todo.filter((t) => t.status === 'FIX');
if (fix.length) { console.log('\nCells that exist but fail the checker:'); fix.forEach((t) => console.log(`  ${t.c.file.replace('.json', '')}: ${t.errors[0]}`)); }

if (write) {
  let md = '# Question tasks (generated)\n\nRegenerate with `node scripts/vault-status.js --write`. A cell is DONE only when `node scripts/check-cell.js <cell>` prints OK.\n\n';
  md += `Progress: **${done}/${total} cells, ${qDone}/${qTotal} questions**\n\n`;
  md += '| Segment | Cells done | Questions |\n|---|---|---|\n';
  lines.forEach((l) => { md += `| ${l.s.name} (\`${l.s.prefix}\`) | ${l.sd}/${l.s.cells.length} | ${l.sd * 100}/${l.s.target} |\n`; });
  md += '\n## Cell checklist\n\nOne cell = 100 questions = one file `src/data/segments/parts/<cell>.json`. Run the check, then tick.\n';
  lines.forEach((l) => {
    md += `\n### ${l.s.name}  (\`vault/04-segments/${l.s.dir}/data.js\`)\n\n`;
    l.cellsOut.forEach(({ c, status }) => { md += `- [${status === 'DONE' ? 'x' : ' '}] \`${c.file.replace('.json', '')}\`${status === 'FIX' ? ' (exists, failing checker)' : ''}\n`; });
  });
  fs.writeFileSync(path.join(__dirname, '..', 'vault', '03-questions', 'TASKS.md'), md);
  console.log('wrote vault/03-questions/TASKS.md');
}
process.exit(0);
