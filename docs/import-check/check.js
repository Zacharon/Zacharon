'use strict';

// Operate on strings throughout. Converting long identifiers to numbers loses digits.
function linesOf(text) {
  if (!text) return [];
  const lines = text.split(/\r\n|[\r\n]/);
  if (!lines.at(-1)) lines.pop();
  return lines;
}

function checkIds(text, skipHeader = false) {
  if (text.length > 2_000_000) throw new Error('Paste at most 2 million characters for one check.');
  const lines = linesOf(text);
  const first = skipHeader ? 1 : 0;
  if (lines.length <= first) throw new Error('Paste at least one ID below the optional header.');
  if (lines.length > 50_000) throw new Error('This checker supports up to 50,000 rows at a time.');

  const exact = new Map();
  const related = new Map();
  const blank = [];
  for (let i = first; i < lines.length; i++) {
    const value = lines[i];
    const clean = value.trim();
    if (!clean) {
      blank.push(i + 1);
      continue;
    }
    if (clean.includes('\t')) {
      throw new Error('Row ' + (i + 1) + ' looks like multiple columns. Paste only the asset ID column.');
    }
    if (!exact.has(value)) {
      const entry = { value, rows: [] };
      exact.set(value, entry);
      const key = /^[0-9]+$/.test(clean) ? clean.replace(/^0+(?=\d)/, '') : clean;
      if (!related.has(key)) related.set(key, []);
      related.get(key).push(entry);
    }
    exact.get(value).rows.push(i + 1);
  }

  const findings = [];
  const affected = new Set(blank);
  function add(kind, entries) {
    findings.push({ kind, entries });
    for (const entry of entries) {
      for (const row of entry.rows) affected.add(row);
    }
  }
  for (const entry of exact.values()) {
    if (entry.rows.length > 1) add('duplicate', [entry]);
  }
  for (const entries of related.values()) {
    const space = entries.some(e => e.value.trim() !== e.value);
    if (entries.length > 1) {
      const zeros = entries.some(e => e.value.trim() !== entries[0].value.trim());
      add(zeros ? (space ? 'both' : 'zeros') : 'spaces', entries);
    } else if (space) {
      add('stray', entries);
    }
  }
  if (blank.length) add('blank', [{ value: '', rows: blank }]);
  return { count: lines.length - first, affected: affected.size, findings };
}

if (typeof module !== 'undefined') module.exports = { checkIds, linesOf };
