'use strict';

const $ = id => document.getElementById(id);
const field = $('ids');
const sample = ['000049', '000050', 'A-085', '000049', '50', 'B-720', ' A-085', 'C-110'].join('\n');
const labels = {
  duplicate: ['Exact duplicate', 'Confirm which asset owns this ID before linking work orders.'],
  zeros: ['Possible match · leading zeros', 'Check the original tags before treating these as one asset.'],
  spaces: ['Possible match · spaces', 'These IDs match if you remove outer whitespace.'],
  both: ['Possible match · zeros and spaces', 'Compare the original tags before removing zeros or spaces.'],
  stray: ['Outer whitespace', 'Confirm whether the extra whitespace belongs in the tag.'],
  blank: ['Missing ID', 'Look up the missing tag or exclude the empty row.']
};
const number = n => n.toLocaleString('en-US');
const rowCount = n => number(n) + (n === 1 ? ' row' : ' rows');
let results = [];
let shown = 0;
let preview = false;

function element(tag, text, name) {
  const node = document.createElement(tag);
  if (name) node.className = name;
  node.textContent = text;
  return node;
}

function locate(row) {
  const value = field.value;
  let start = 0;
  for (let i = 1; i < row; i++) start = value.indexOf('\n', start) + 1;
  const end = value.indexOf('\n', start);
  field.focus();
  field.setSelectionRange(start, end < 0 ? value.length : end);
  const height = parseFloat(getComputedStyle(field).lineHeight);
  field.scrollTop = height * (row - 3);
  field.scrollLeft = 0;
  field.scrollIntoView({ block: 'center' });
}

function marked(value) {
  const leading = value.length - value.trimStart().length;
  const trailing = value.length - value.trimEnd().length;
  return '·'.repeat(leading) + value.trim() + '·'.repeat(trailing);
}

function renderEntry({ value, rows }) {
  const line = element('div', '', 'pair');
  const tag = element('code', value ? marked(value) : 'Blank');
  tag.dir = 'auto';
  const keys = element('span', rows.length === 1 ? 'Row ' : 'Rows ', 'refs');
  function showRefs(from) {
    const end = Math.min(from + 10, rows.length);
    for (let i = from; i < end; i++) {
      if (i && preview) keys.append(', ');
      const row = rows[i];
      const link = element(preview ? 'span' : 'button', number(row));
      if (!preview) {
        link.setAttribute('aria-label', 'Select row ' + row);
        link.addEventListener('click', () => locate(row));
      }
      keys.append(link);
    }
    if (end < rows.length) {
      const next = element('button', 'More rows');
      next.addEventListener('click', () => {
        next.remove();
        showRefs(end);
        keys.querySelectorAll('button')[end]?.focus();
      });
      keys.append(' ', next);
    }
  }
  showRefs(0);
  line.append(tag, keys);
  return line;
}

function renderFinding({ kind, entries }) {
  const [title, hint] = labels[kind];
  const item = element('article', '', kind);
  item.append(element('h3', title));
  function showEntries(from) {
    const end = Math.min(from + 8, entries.length);
    for (let i = from; i < end; i++) item.append(renderEntry(entries[i]));
    if (end < entries.length) {
      const next = element('button', 'More IDs in this group', 'link');
      next.addEventListener('click', () => {
        next.remove();
        showEntries(end);
        item.querySelectorAll('.pair')[end]?.querySelector('button')?.focus();
      });
      item.append(next);
    } else {
      item.append(element('p', hint));
    }
  }
  showEntries(0);
  return item;
}

function showPage() {
  const end = Math.min(shown + 10, results.length);
  while (shown < end) $('findings').append(renderFinding(results[shown++]));
  $('more').hidden = shown === results.length;
  $('more').textContent = 'Show more findings (' + number(results.length - shown) + ' left)';
}

function report(isPreview) {
  let checked;
  try {
    checked = checkIds(isPreview ? sample : field.value, !isPreview && $('header').checked);
  } catch (error) {
    $('error').textContent = error.message;
    $('error').hidden = false;
    field.setAttribute('aria-invalid', 'true');
    field.focus();
    return;
  }
  preview = isPreview;
  results = checked.findings;
  shown = 0;
  $('report-title').textContent = preview ? 'Example report' : 'Your report';
  $('total').textContent = rowCount(checked.count);
  $('summary').textContent = checked.affected
    ? rowCount(checked.affected) + ' to review' + (preview ? ' in the example.' : '. Select a row number to find it.')
    : 'No duplicates, possible matches, extra outer spaces or blank rows found.';
  $('findings').replaceChildren();
  showPage();
  if (!preview) {
    $('report-title').focus({ preventScroll: true });
    if (matchMedia('(max-width: 779px)').matches) {
      $('report-title').scrollIntoView({ block: 'start' });
    } else {
      $('report-title').scrollIntoView({ block: 'nearest' });
    }
  }
}

function refresh() {
  const empty = !field.value;
  $('example').hidden = !empty;
  $('clear').hidden = empty;
  $('error').hidden = true;
  field.removeAttribute('aria-invalid');
  const lines = field.value.length > 2_000_000 ? null : linesOf(field.value);
  $('count').textContent = lines ? rowCount(lines.length) : 'Over size limit';
  const count = Math.max(8, Math.min(50_000, lines?.length || 0));
  if ($('lines').dataset.count !== String(count)) {
    $('lines').textContent = Array.from({ length: count }, (_, i) => i + 1).join('\n');
    $('lines').dataset.count = count;
  }
  $('lines').scrollTop = field.scrollTop;
  if (empty) {
    report(true);
  } else {
    $('report-title').textContent = 'Your report';
    $('total').textContent = '';
    $('summary').textContent = 'Choose Check IDs to compare the rows in your list.';
    results = [];
    $('findings').replaceChildren();
    $('more').hidden = true;
  }
}

$('example').addEventListener('click', () => {
  if (field.value) return;
  field.value = sample;
  $('header').checked = false;
  refresh();
  report(false);
});
$('clear').addEventListener('click', () => {
  field.value = '';
  $('header').checked = false;
  refresh();
  field.focus();
});
$('check').addEventListener('click', () => report(false));
$('more').addEventListener('click', () => {
  const start = shown;
  showPage();
  $('findings').children[start].querySelector('button')?.focus();
});
field.addEventListener('input', refresh);
$('header').addEventListener('change', refresh);
field.addEventListener('scroll', () => { $('lines').scrollTop = field.scrollTop; });
refresh();
