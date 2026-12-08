// Smoke tests of the Express app without MongoDB: public routes, redirects,
// static files and the 404 page. Routes that query the database are not called.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');
const { createApp } = require('../src/app');

// Without a connection Mongoose would wait forever; fail fast instead.
mongoose.set('bufferCommands', false);

let server;
let base;

before(async () => {
  server = createApp().listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

const get = (path) => fetch(`${base}${path}`, { redirect: 'manual' });

test('/ redirects a visitor to /login', async () => {
  const res = await get('/');
  assert.equal(res.status, 302);
  assert.equal(res.headers.get('location'), '/login');
});

test('/login renders the sign-in form with the stylesheet', async () => {
  const res = await get('/login');
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /<title>Login \| BiblioApp<\/title>/);
  assert.match(html, /<form action="\/login" method="POST"/);
  assert.match(html, /Sign in/);
  assert.match(html, /<link rel="stylesheet" href="\/styles.css">/);
});

test('/register renders the account form', async () => {
  const res = await get('/register');
  assert.equal(res.status, 200);
  assert.match(await res.text(), /<form action="\/register" method="POST"/);
});

for (const path of ['/dashboard', '/libros', '/libros/nuevo', '/prestamos', '/prestamos/nuevo']) {
  test(`${path} requires a session`, async () => {
    const res = await get(path);
    assert.equal(res.status, 302);
    assert.equal(res.headers.get('location'), '/login');
  });
}

test('static files are served from public/', async () => {
  const css = await get('/styles.css');
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type'), /text\/css/);
  const js = await get('/app.js');
  assert.equal(js.status, 200);
});

for (const path of ['/login', '/no-such-page']) {
  test(`${path} shows the current year in the footer`, async () => {
    const res = await get(path);
    const expected = `© ${new Date().getFullYear()} BiblioApp`;
    assert.ok((await res.text()).includes(expected));
  });
}

test('unknown pages render the 404 view', async () => {
  const res = await get('/no-such-page');
  assert.equal(res.status, 404);
  assert.match(await res.text(), /The requested page does not exist\./);
});
