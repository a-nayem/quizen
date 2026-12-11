/** Validates one cell file (100 questions). Returns { ok, errors[], summary } */
const fs = require('fs');
const path = require('path');
const { PARTS_DIR, KINDS, CHUNK } = require('./spec');
const { auditCell } = require('./audit');

const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;

function checkCell(spec, cell) {
  const errs = [];
  let quality = 'ok';
  const f = path.join(PARTS_DIR, cell.file);
  if (!fs.existsSync(f)) return { ok: false, missing: true, errors: [`missing file ${cell.file}`] };
  let all;
  try { all = JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return { ok: false, errors: [`${cell.file} invalid JSON: ${e.message}`] }; }
  if (!Array.isArray(all)) return { ok: false, errors: [`${cell.file} is not a JSON array`] };
  const topics = Object.keys(spec.topics);
  const W = spec.words;
  const first = (cell.chunk - 1) * CHUNK + 1;
  const ids = new Set();
  const titles = new Set();
  const kinds = { technical: 0, theoretical: 0, scenario: 0 };
  const answers = [0, 0, 0, 0];
  const perTopic = {};
  all.forEach((q, i) => {
    const at = q && q.id ? q.id : `#${i}`;
    const bad = (m) => errs.push(`${at}: ${m}`);
    if (!q || typeof q !== 'object') return bad('not an object');
    const want = `${cell.bank}-${cell.tier}-`;
    const num = typeof q.id === 'string' && q.id.startsWith(want) ? Number(q.id.slice(want.length)) : NaN;
    if (!/^\d{3}$/.test(String(q.id || '').slice(want.length)) || !(num >= first && num < first + CHUNK)) bad(`id must be ${want}${String(first).padStart(3, '0')} .. ${want}${String(first + CHUNK - 1).padStart(3, '0')}`);
    if (ids.has(q.id)) bad('duplicate id');
    ids.add(q.id);
    if (cell.lang) { if (q.language !== cell.lang) bad(`language must be "${cell.lang}"`); } else if (q.language != null) bad('this segment has no language banks: omit "language"');
    if (q.difficulty !== cell.tier) bad(`difficulty must be "${cell.tier}"`);
    if (!KINDS.includes(q.kind)) bad('kind must be technical | theoretical | scenario'); else kinds[q.kind] += 1;
    if (!topics.includes(q.topic)) bad(`topic "${q.topic}" is not a topic key in the segment data.js`); else perTopic[q.topic] = (perTopic[q.topic] || 0) + 1;
    const tw = words(q.title);
    if (typeof q.title !== 'string' || tw < W.title[0] || tw > W.title[1] || /\?/.test(q.title)) bad(`title must be ${W.title[0]}-${W.title[1]} words, no question mark`);
    else { const t = q.title.toLowerCase(); if (titles.has(t)) bad('duplicate title'); titles.add(t); }
    if (typeof q.question !== 'string') return bad('question missing');
    const paras = q.question.split('\n\n');
    if (paras.length !== 5 || paras.some((p) => !p.trim())) bad(`question must be exactly 5 paragraphs separated by a blank line (has ${paras.length})`);
    const w = words(q.question);
    if (w < W.question[0] || w > W.question[1]) bad(`question is ${w} words (allowed ${W.question[0]}-${W.question[1]}, aim 60-120)`);
    if (paras.length === 5 && !/\?\s*$/.test(paras[4].trim())) bad('5th paragraph (your call) must end with a question mark');
    if (/^\s*(context|confusion|limits|possibilities|your call)\s*[:-]/im.test(q.question) || /\n\s*[-*]\s/.test(q.question)) bad('no beat labels or bullet lists in question text');
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some((o) => typeof o !== 'string' || words(o) < W.option[0] || words(o) > W.option[1])) bad(`options: exactly 4 strings of ${W.option[0]}-${W.option[1]} words`);
    else if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== 4) bad('duplicate options');
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) bad('correctIndex must be 0-3'); else answers[q.correctIndex] += 1;
    if (typeof q.explanation !== 'string' || words(q.explanation) < W.explanation) bad(`explanation needs at least ${W.explanation} words`);
    if (!Array.isArray(q.optionNotes) || q.optionNotes.length !== 4) bad('optionNotes must have exactly 4 entries');
    else q.optionNotes.forEach((n, k) => {
      if (k === q.correctIndex && n !== '') bad('optionNotes entry for the correct option must be ""');
      if (k !== q.correctIndex && (typeof n !== 'string' || words(n) < W.note)) bad(`optionNotes[${k}] must explain why that option fails (${W.note}+ words)`);
    });
    if (typeof q.takeaway !== 'string' || words(q.takeaway) < W.takeaway) bad('takeaway missing');
    if (q.code != null) {
      const c = q.code;
      if (typeof c !== 'object' || typeof c.text !== 'string' || !c.text.trim() || typeof c.file !== 'string' || typeof c.lang !== 'string' || !/^[a-z0-9+#.-]+$/.test(c.lang)) bad('code must be null or { file, lang, text }');
      else if (cell.lang && c.lang !== cell.lang) bad(`code.lang must be "${cell.lang}" in this bank`);
    } else if (q.kind === 'technical' && spec.code.technical === 'required') bad('technical questions need a code (or data) snippet in this segment');
    const blob = JSON.stringify(q);
    if (/[—–]/.test(blob)) bad('contains an em/en dash');
    if (/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(blob)) bad('contains an emoji');
    if (/,\s+(and|or)\s/.test(q.question) && /,\s+[^,.]+,\s+[^,.]+,\s+(and|or)\s/.test(q.question)) bad('possible Oxford comma in question text (a, b, and c): remove the comma before and/or');
  });
  if (all.length !== CHUNK) errs.push(`expected ${CHUNK} questions, found ${all.length}`);
  KINDS.forEach((k) => { if (kinds[k] !== spec.kinds[k]) errs.push(`kind ${k}: ${kinds[k]} (want ${spec.kinds[k]})`); });
  if (all.length >= 50 && Math.max(...answers) > 40) errs.push(`correctIndex too skewed: ${answers.join('/')} (max 40 per slot)`);
  const maxPer = Math.max(8, Math.ceil(300 / topics.length));
  const unused = topics.filter((t) => !perTopic[t]);
  if (unused.length) errs.push(`topics never used: ${unused.join(', ')}`);
  Object.entries(perTopic).forEach(([t, n]) => { if (n > maxPer) errs.push(`topic "${t}" used ${n} times (max ${maxPer}): spread the topics`); });
  if (!errs.length) {
    const a = auditCell(spec, cell, all);
    if (a.level === 'FAIL') a.why.forEach((w) => errs.push(`QUALITY AUDIT: ${w}`));
    else if (a.level === 'WARN') quality = `WARN (boiler ${a.boiler}, optUniq ${a.optUniq}, openUniq ${a.openUniq})`;
  }
  return { ok: errs.length === 0, errors: errs, summary: `${all.length} questions, kinds ${kinds.technical}/${kinds.theoretical}/${kinds.scenario}, answers ${answers.join('/')}, quality ${quality}` };
}

module.exports = { checkCell, words };
