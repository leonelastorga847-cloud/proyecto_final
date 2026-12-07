const { test } = require('node:test');
const assert = require('node:assert/strict');
const { toDateInput, formatDate } = require('../src/utils/dates');

test('toDateInput returns YYYY-MM-DD or an empty string', () => {
  assert.equal(toDateInput('2026-12-07T15:00:00Z'), '2026-12-07');
  assert.equal(toDateInput(null), '');
  assert.equal(toDateInput(''), '');
});

test('formatDate returns a readable date or a dash', () => {
  assert.equal(formatDate(null), '-');
  const text = formatDate('2026-12-07T15:00:00Z');
  assert.match(text, /2026/);
});
