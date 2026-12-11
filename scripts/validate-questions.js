#!/usr/bin/env node
/**
 * Validates every segment question bank (src/data/segments/*.js):
 *  - schema: unique id, exactly 4 options, valid correctIndex, non-empty explanation, valid difficulty, no duplicate options
 *  - duplicate ids across files
 *  - per-tier counts vs targets (warnings only)
 *
 *   npm run questions:validate        (exit code 1 when any question is invalid)
 */
const loadEngine = require('./lib/load-engine');
const { verifyBanks } = loadEngine({ seed: false });
const DIFFICULTY_IDS = ['easy', 'medium', 'hard', 'superhard', 'killer'];

const report = verifyBanks();
const tiers = DIFFICULTY_IDS;
let errors = 0;
let warnings = 0;

console.log('\nQuizen question bank report\n');
report.segments.forEach((s) => {
  const perTier = s.bankTarget / tiers.length;
  console.log(`${s.id.padEnd(16)} ${String(s.valid).padStart(4)}/${s.target}`);
  const banks = s.hasLanguage ? ['java', 'c', 'python'] : ['any'];
  banks.forEach((l) => {
    const counts = (s.byLangTier && s.byLangTier[l]) || Object.fromEntries(tiers.map((t) => [t, 0]));
    const row = tiers.map((t) => `${t}:${counts[t]}/${perTier}`).join('  ');
    console.log(`${''.padEnd(4)}${(s.hasLanguage ? l : 'bank').padEnd(8)}${row}`);
    tiers.forEach((t) => {
      if (counts[t] !== perTier && s.total > 0) {
        warnings += 1;
        console.log(`  warn: ${s.id}${s.hasLanguage ? '/' + l : ''} ${t} has ${counts[t]} (target ${perTier})`);
      }
    });
  });
  s.errors.forEach((e) => {
    errors += 1;
    console.log(`  ERROR ${s.id} ${e.id}: ${e.problems.join('; ')}`);
  });
});
console.log(`\nTotal valid: ${report.total}/${report.target} (${report.percent}%)  errors: ${errors}  warnings: ${warnings}\n`);
process.exit(errors ? 1 : 0);
