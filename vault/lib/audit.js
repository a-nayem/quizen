/**
 * Anti-template audit for one cell (100 questions). check.js calls it, so a cell cannot be DONE if it fails.
 *   dupQ      questions whose full text appears more than once in the same bank (must be 0)
 *   boiler    share of words (in questions without code) covered by 8-word phrases repeated in 10% or more of those questions
 *   optUniq   share of option strings that are unique in the cell
 *   openUniq  share of distinct first-8-word openers
 *   badQ      last paragraph with 2+ question marks, or an impossible "X of N" with X > N
 *   ansUniq   share of distinct correct-answer texts in the cell (target > 0.9)
 *   optMax    most times one option string is reused in the cell (target < 5)
 *   optDup    questions where two options are the same after lowercasing and stripping punctuation and stop words
 * Hand-written cells score boiler < 0.15, optUniq > 0.97, openUniq > 0.9.
 */
const fs = require('fs');
const path = require('path');
const { PARTS_DIR } = require('./spec');

const T = { boiler: [0.25, 0.4], optUniq: [0.95, 0.85], openUniq: [0.8, 0.6], ansUniq: [0.9, 0.7], optMax: [4, 10] }; // [warn, fail]
// Same idea reused in different contexts is intended. What is NOT allowed: the exact same question (text AND code), or options that do not change with the context
// (the player could pick the answer without reading the question).
const sig = (q) => `${q.question.trim()}||${q.code && q.code.text ? q.code.text.trim() : ''}`;
const fullText = (q) => `${q.question} ${q.code && q.code.text ? q.code.text : ''}`;
const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').split(/\s+/).filter(Boolean);
const STOP = new Set(['the', 'a', 'an', 'only', 'if', 'when', 'is', 'are', 'its', 'it', 'than', 'to', 'of', 'that']);
// option identity keeps every symbol (math options differ only by symbols such as -, pi or a superscript)
const key = (s) => s.toLowerCase().replace(/[\s.,;:!?"'`]+/g, ' ').trim().split(' ').filter((w) => !STOP.has(w)).join(' ');
const bankCache = new Map();

function bankCounts(spec, cell) {
  if (bankCache.has(cell.bank)) return bankCache.get(cell.bank);
  const m = new Map();
  spec.cells.filter((c) => c.bank === cell.bank).forEach((c) => {
    const f = path.join(PARTS_DIR, c.file);
    if (!fs.existsSync(f)) return;
    try { JSON.parse(fs.readFileSync(f, 'utf8')).forEach((q) => { if (q && typeof q.question === 'string') m.set(sig(q), (m.get(sig(q)) || 0) + 1); }); } catch (e) { /* reported by checkCell */ }
  });
  bankCache.set(cell.bank, m);
  return m;
}

function auditCell(spec, cell, qs) {
  const full = bankCounts(spec, cell);
  const dupQ = qs.filter((q) => full.get(sig(q)) > 1).length;
  // technical questions with code carry their variation in the code, so a stable question frame is fine there.
  // Boilerplate and opener checks apply to every question that has no code.
  const prose = qs.filter((q) => !(q.code && q.code.text));
  const toks = prose.map((q) => norm(fullText(q)));
  const minRep = Math.max(6, Math.round(prose.length * 0.1));
  const sh = new Map();
  toks.forEach((t) => { const seen = new Set(); for (let i = 0; i + 8 <= t.length; i += 1) { const k = t.slice(i, i + 8).join(' '); if (!seen.has(k)) { seen.add(k); sh.set(k, (sh.get(k) || 0) + 1); } } });
  let cov = 0; let tot = 0;
  toks.forEach((t) => { const hit = new Array(t.length).fill(false); for (let i = 0; i + 8 <= t.length; i += 1) if (sh.get(t.slice(i, i + 8).join(' ')) >= minRep) for (let j = i; j < i + 8; j += 1) hit[j] = true; cov += hit.filter(Boolean).length; tot += t.length; });
  const boiler = tot ? cov / tot : 0;
  const opts = qs.flatMap((q) => q.options.map((o) => o.trim().toLowerCase()));
  const optUniq = new Set(opts).size / opts.length;
  const correct = qs.map((q) => q.options[q.correctIndex].trim().toLowerCase());
  const ansUniq = new Set(correct).size / qs.length;
  const cnt = new Map();
  opts.forEach((o) => cnt.set(o, (cnt.get(o) || 0) + 1));
  const optMax = Math.max(...cnt.values());
  const openUniq = toks.length ? new Set(toks.map((t) => t.slice(0, 8).join(' '))).size / toks.length : 1;
  let badQ = 0; let optDup = 0;
  qs.forEach((q) => {
    const last = q.question.split('\n\n').pop();
    if ((last.match(/\?/g) || []).length > 1) badQ += 1;
    if ([...q.question.matchAll(/(\d+) of (\d+)\b/g)].some((x) => Number(x[1]) > Number(x[2]))) badQ += 1;
    if (new Set(q.options.map(key)).size < 4) optDup += 1;
  });
  let level = 'OK';
  const bump = (v, [w, f], hi) => { const bad = hi ? v >= f : v <= f; const warn = hi ? v >= w : v <= w; if (bad) level = 'FAIL'; else if (warn && level !== 'FAIL') level = 'WARN'; };
  bump(boiler, T.boiler, true); bump(ansUniq, T.ansUniq, false); bump(optMax, T.optMax, true); bump(optUniq, T.optUniq, false); bump(openUniq, T.openUniq, false);
  if (dupQ > 0 || badQ > 0 || optDup > 0) level = 'FAIL';
  const why = [];
  if (dupQ) why.push(`${dupQ} questions repeat the exact text of another question in the bank`);
  if (boiler >= T.boiler[1]) why.push(`boilerplate ${boiler.toFixed(2)} (need < ${T.boiler[1]}): phrases are copy-pasted across questions`);
  if (optUniq <= T.optUniq[1]) why.push(`only ${(optUniq * 100).toFixed(0)}% of options are unique (need > ${T.optUniq[1] * 100}%): options are reused or generic`);
  if (ansUniq <= T.ansUniq[1]) why.push(`only ${(ansUniq * 100).toFixed(0)}% of correct answers are distinct (need > ${T.ansUniq[1] * 100}%): answers do not change with the context, so the player can guess without reading`);
  if (optMax >= T.optMax[1]) why.push(`one option text is reused ${optMax} times in the cell (max ${T.optMax[1] - 1}): options must be written for each question`);
  if (openUniq <= T.openUniq[1]) why.push(`only ${(openUniq * 100).toFixed(0)}% distinct openers (need > ${T.openUniq[1] * 100}%): vary the framing`);
  if (badQ) why.push(`${badQ} questions have 2+ question marks in the last paragraph or an impossible "X of N"`);
  if (optDup) why.push(`${optDup} questions have two options that say the same thing (two right answers)`);
  return { level, dupQ, boiler: +boiler.toFixed(2), optUniq: +optUniq.toFixed(2), ansUniq: +ansUniq.toFixed(2), optMax, openUniq: +openUniq.toFixed(2), badQ, optDup, why };
}

/** Per-question offenders: options reused 5+ times in the cell, duplicate-meaning options, impossible numbers, double question marks. */
function badQuestions(qs) {
  const cnt = new Map();
  qs.forEach((q) => q.options.forEach((o) => { const k = o.trim().toLowerCase(); cnt.set(k, (cnt.get(k) || 0) + 1); }));
  const out = [];
  const prose = qs.filter((q) => !(q.code && q.code.text));
  const minRep = Math.max(6, Math.round(prose.length * 0.1));
  const sh = new Map();
  prose.forEach((q) => { const t = norm(fullText(q)); const seen = new Set(); for (let i = 0; i + 8 <= t.length; i += 1) { const k = t.slice(i, i + 8).join(' '); if (!seen.has(k)) { seen.add(k); sh.set(k, (sh.get(k) || 0) + 1); } } });
  const coverage = (q) => { const t = norm(fullText(q)); const hit = new Array(t.length).fill(false); for (let i = 0; i + 8 <= t.length; i += 1) if (sh.get(t.slice(i, i + 8).join(' ')) >= minRep) for (let j = i; j < i + 8; j += 1) hit[j] = true; return t.length ? hit.filter(Boolean).length / t.length : 0; };
  qs.forEach((q) => {
    const r = [];
    if (!(q.code && q.code.text)) { const c = coverage(q); if (c >= 0.4) r.push(`${Math.round(c * 100)}% of the text is phrases repeated across the cell`); }
    const reused = q.options.filter((o) => cnt.get(o.trim().toLowerCase()) >= 5).length;
    if (reused) r.push(`${reused} option(s) reused in 5+ questions of the cell`);
    if (new Set(q.options.map(key)).size < 4) r.push('two options say the same thing');
    if ([...q.question.matchAll(/(\d+) of (\d+)\b/g)].some((x) => Number(x[1]) > Number(x[2]))) r.push('impossible "X of N" data');
    if (((q.question.split('\n\n').pop()).match(/\?/g) || []).length > 1) r.push('2+ question marks in the last paragraph');
    if (r.length) out.push({ id: q.id, reasons: r });
  });
  return out;
}

module.exports = { auditCell, badQuestions, T };
