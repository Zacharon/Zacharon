// Run with node --test tests/import-check.test.cjs from the repository root.
const test = require('node:test');
const assert = require('node:assert/strict');
const { checkIds, linesOf } = require('../docs/import-check/check.js');

test('reports every exact occurrence, including punctuation, with original line numbers', () => {
  const a = checkIds('ID\r\nA-1\r\nA-2\r\nA-1\r\nA-1\r\n', true);
  assert.deepEqual(a, { count: 4, affected: 3, findings: [
    { kind: 'duplicate', entries: [{ value: 'A-1', rows: [2, 4, 5] }] }
  ] });
});

test('separates exact from possible and counts repeated rows only once', () => {
  const a = checkIds('000050\n50\n50');
  assert.equal(a.affected, 3);
  assert.deepEqual(a.findings.map(x => x.kind), ['duplicate', 'zeros']);
  assert.deepEqual(a.findings[0].entries[0].rows, [2, 3]);
  assert.deepEqual(a.findings[1].entries.map(x => x.value), ['000050', '50']);
  assert.equal(checkIds('000\n0').findings[0].kind, 'zeros');
});

test('preserves outer whitespace, internal spaces, case, long numbers and mixed identifiers', () => {
  const a = checkIds('Tag\n Tag\nTag\u00a0\n\t0022\n22\nH-6 ');
  assert.deepEqual(a.findings.map(x => x.kind), ['spaces', 'both', 'stray']);
  assert.deepEqual(a.findings[0].entries.map(x => x.value), ['Tag', ' Tag', 'Tag\u00a0']);
  assert.equal(checkIds('Tag\ntag\nT ag\nT  ag\nA00050\nA50\n9007199254740993\n9007199254740992').affected, 0);
  assert.deepEqual(checkIds(' 1\n 1').findings.map(x => x.kind), ['duplicate', 'stray']);
});

test('a final newline is a terminator while blank rows still need review', () => {
  assert.deepEqual(linesOf('ID\rA\r\n\rB\n'), ['ID', 'A', '', 'B']);
  const a = checkIds('\nA\n \n\n');
  assert.equal(a.count, 4);
  assert.deepEqual(a.findings[0].entries[0].rows, [1, 3, 4]);
  assert.deepEqual(linesOf(''), []);
  assert.equal(checkIds('A\n').affected, 0);
});

test('no header guessing or silent partial checks', () => {
  assert.equal(checkIds('ID\nID').affected, 2);
  assert.equal(checkIds('ID\nID', true).affected, 0);
  assert.throws(() => checkIds('ID', true), /at least one/);
  assert.throws(() => checkIds('A\nB\tRoom 4'), /Row 2/);
  assert.throws(() => checkIds('1\n'.repeat(50001)), /50,000/);
  assert.throws(() => checkIds('1'.repeat(2000001)), /2 million/);
  assert.equal(checkIds('A\n'.repeat(50000)).affected, 50000);
});
