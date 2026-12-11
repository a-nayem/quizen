/**
 * Loads every segment spec (vault/04-segments/<id>/data.js), merges the shared defaults and derives banks and cells.
 * A CELL is the unit of work: 100 questions for one bank x one tier x one chunk, saved as
 *   src/data/segments/parts/<bankKey>-<tier>-<chunk>.json
 * bankKey = <prefix>-<language> for language segments (ds-java), <prefix> otherwise (db).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const SEG_DIR = path.join(__dirname, '..', '04-segments');
const PARTS_DIR = path.join(ROOT, 'src', 'data', 'segments', 'parts');
const TIERS = ['easy', 'medium', 'hard', 'superhard', 'killer'];
const KINDS = ['technical', 'theoretical', 'scenario'];
const CHUNK = 100;

const DEFAULTS = {
  seconds: 60,
  languages: null,
  perTier: 100, // questions per tier PER BANK (Math: 400)
  kinds: { technical: 34, theoretical: 33, scenario: 33 }, // split of every 100-question cell
  words: { question: [50, 140], option: [5, 45], explanation: 15, note: 4, takeaway: 4, title: [2, 9] },
  code: { technical: 'required', note: '' },
};

function loadSpecs() {
  const ids = fs
    .readdirSync(SEG_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(SEG_DIR, d.name, 'data.js')))
    .map((d) => d.name);
  const specs = ids.map((dir) => {
    const raw = require(path.join(SEG_DIR, dir, 'data.js'));
    const s = { ...DEFAULTS, ...raw, words: { ...DEFAULTS.words, ...(raw.words || {}) }, code: { ...DEFAULTS.code, ...(raw.code || {}) } };
    s.dir = dir;
    s.chunksPerTier = s.perTier / CHUNK;
    s.banks = (s.languages || [null]).map((lang) => ({ lang, key: lang ? `${s.prefix}-${lang}` : s.prefix }));
    s.target = s.perTier * TIERS.length * s.banks.length;
    s.cells = [];
    s.banks.forEach((b) => TIERS.forEach((tier) => { for (let chunk = 1; chunk <= s.chunksPerTier; chunk += 1) s.cells.push({ seg: s.id, bank: b.key, lang: b.lang, tier, chunk, file: `${b.key}-${tier}-${chunk}.json` }); }));
    return s;
  });
  const order = ['data-structures', 'algorithms', 'database', 'system-design', 'backend', 'ai-ml', 'negotiation', 'self-control', 'philosophy', 'psychology', 'math'];
  return specs.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

module.exports = { ROOT, PARTS_DIR, TIERS, KINDS, CHUNK, DEFAULTS, loadSpecs };
