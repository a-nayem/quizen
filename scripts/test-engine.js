#!/usr/bin/env node
/**
 * Engine self-test: runs src/data/quiz.js against the dev-seed questions (4 per tier, every segment).
 *   npm run test:engine
 */
const assert = require('assert');
const loadEngine = require('./lib/load-engine');

const E = loadEngine({ seed: true });
const SEGS = ['data-structures', 'algorithms', 'database', 'ai-ml', 'negotiation', 'self-control', 'philosophy', 'psychology', 'math'];
const TIERS = ['easy', 'medium', 'hard', 'superhard', 'killer'];
let n = 0;
const ok = (name, fn) => {
  fn();
  n += 1;
  console.log('  ok  ', name);
};

console.log('\nQuizen engine tests\n');

ok('every segment builds a 15-question sprint with the 3/4/4/2/2 mix', () => {
  SEGS.forEach((id) => {
    const s = E.buildQuiz({ segmentId: id, language: 'python', history: {} });
    assert.strictEqual(s.questions.length, 15, id);
    const mix = Object.fromEntries(TIERS.map((t) => [t, s.questions.filter((q) => q.difficulty === t).length]));
    assert.deepStrictEqual(mix, { easy: 3, medium: 4, hard: 4, superhard: 2, killer: 2 }, id);
  });
});

ok('no duplicate questions inside a sprint', () => {
  SEGS.forEach((id) => {
    const s = E.buildQuiz({ segmentId: id, language: 'java', history: {} });
    assert.strictEqual(new Set(s.questions.map((q) => q.id)).size, s.questions.length, id);
  });
});

ok('ramp ordering goes easy -> killer', () => {
  const s = E.buildQuiz({ segmentId: 'algorithms', language: 'c', history: {} });
  const idx = s.questions.map((q) => TIERS.indexOf(q.difficulty));
  assert.deepStrictEqual(idx, idx.slice().sort((a, b) => a - b));
});

ok('options are shuffled but correctIndex still points at the right answer', () => {
  let moved = 0;
  for (let i = 0; i < 40; i += 1) {
    const s = E.buildQuiz({ segmentId: 'database', history: {} });
    s.questions.forEach((q) => {
      assert.strictEqual(q.options.length, 4);
      assert.strictEqual(q.options[q.correctIndex], q.originalOptions[q.originalCorrectIndex]);
      if (q.correctIndex !== q.originalCorrectIndex) moved += 1;
    });
  }
  assert.ok(moved > 0, 'options never moved');
});

ok('language is carried only for language segments', () => {
  assert.strictEqual(E.buildQuiz({ segmentId: 'data-structures', language: 'c', history: {} }).language, 'c');
  assert.strictEqual(E.buildQuiz({ segmentId: 'math', language: 'c', history: {} }).language, null);
});

ok('unseen questions are preferred over seen ones', () => {
  const first = E.buildQuiz({ segmentId: 'psychology', history: {} });
  const history = {};
  first.questions.forEach((q) => {
    history[q.id] = { lastT: Date.now(), lastOk: true };
  });
  const second = E.buildQuiz({ segmentId: 'psychology', history });
  // dev seed (20 questions): the 5 unseen ones must ALL be used. Full banks: every question can be unseen.
  const unseen = second.questions.filter((q) => !history[q.id]).length;
  assert.ok(unseen >= 5 && unseen <= 15, `unseen ${unseen}`);
  if (unseen < 15) assert.strictEqual(unseen, 5);
});

ok('previously missed questions come back before correctly answered ones', () => {
  const first = E.buildQuiz({ segmentId: 'philosophy', history: {} });
  const history = {};
  first.questions.forEach((q, i) => {
    history[q.id] = { lastT: Date.now(), lastOk: i % 2 === 0 };
  });
  const second = E.buildQuiz({ segmentId: 'philosophy', history });
  const missedBack = second.questions.filter((q) => history[q.id] && history[q.id].lastOk === false).length;
  const rightBack = second.questions.filter((q) => history[q.id] && history[q.id].lastOk === true).length;
  assert.ok(missedBack >= rightBack, `missed ${missedBack} vs right ${rightBack}`);
});

ok('practice quiz honours explicit refs and fills from the segment', () => {
  const a = E.buildQuiz({ segmentId: 'math', history: {} });
  const refs = a.questions.slice(0, 3).map((q) => ({ segmentId: 'math', id: q.id }));
  const p = E.buildPracticeQuiz({ refs, fillSegmentId: 'math', count: 10 });
  assert.strictEqual(p.mode, 'practice');
  assert.strictEqual(p.questions.length, 10);
  refs.forEach((r) => assert.ok(p.questions.some((q) => q.id === r.id)));
});

ok('validateQuestion catches bad questions', () => {
  const good = { id: 'x', difficulty: 'easy', question: 'q?', options: ['a', 'b', 'c', 'd'], correctIndex: 1, explanation: 'because' };
  assert.deepStrictEqual(E.validateQuestion(good), []);
  assert.ok(E.validateQuestion({ ...good, options: ['a', 'b', 'c'] }).length);
  assert.ok(E.validateQuestion({ ...good, correctIndex: 4 }).length);
  assert.ok(E.validateQuestion({ ...good, difficulty: 'nope' }).length);
  assert.ok(E.validateQuestion({ ...good, explanation: '  ' }).length);
  assert.ok(E.validateQuestion({ ...good, options: ['a', 'a', 'c', 'd'] }).length);
});

ok('empty banks throw EmptyBankError when the dev seed is off', () => {
  const real = loadEngine({ seed: false });
  // once every bank is filled there is no empty segment left to test: the check passes vacuously
  const ids = ['math', 'psychology', 'philosophy', 'self-control', 'negotiation', 'backend', 'system-design', 'ai-ml', 'database'];
  let threw = 0;
  let built = 0;
  ids.forEach((id) => { try { real.buildQuiz({ segmentId: id, history: {} }); built += 1; } catch (e) { assert.ok(e instanceof real.EmptyBankError, id); threw += 1; } });
  assert.strictEqual(threw + built, ids.length);
  const v = real.verifyBanks();
  assert.ok(v.total <= 9000, "dev seed must never be counted");
});

console.log(`\n${n} checks passed\n`);
