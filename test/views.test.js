// Every EJS view must compile (catches template syntax errors) and the
// stylesheet must have balanced braces.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ejs = require('ejs');

const viewsDir = path.join(__dirname, '..', 'src', 'views');

function listViews(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listViews(full);
    return entry.name.endsWith('.ejs') ? [full] : [];
  });
}

const views = listViews(viewsDir);

test('there are views to check', () => {
  assert.ok(views.length >= 10, `found ${views.length} views`);
});

for (const file of views) {
  test(`view compiles: ${path.relative(viewsDir, file)}`, () => {
    assert.doesNotThrow(() => ejs.compile(fs.readFileSync(file, 'utf8'), { filename: file }));
  });
}

test('public/styles.css has balanced braces and comments', () => {
  const css = fs.readFileSync(path.join(__dirname, '..', 'public', 'styles.css'), 'utf8');
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!withoutComments.includes('/*'), 'unclosed comment');
  let depth = 0;
  for (const ch of withoutComments) {
    if (ch === '{') depth += 1;
    if (ch === '}') depth -= 1;
    assert.ok(depth >= 0, 'closing brace without opening');
  }
  assert.equal(depth, 0, 'unclosed brace');
});
