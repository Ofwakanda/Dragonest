// Run against a locally running build. No external messages are sent.
const assert = require('node:assert/strict');
const base = new URL(process.argv[2] || 'http://127.0.0.1:3000');
assert(['localhost', '127.0.0.1'].includes(base.hostname), 'Use a local test server');
const request = (p, options) => fetch(new URL(p, base), options);
(async () => {
  for (const page of ['/', '/catalogue', '/about', '/taskers', '/accessibility', '/pricing', '/trust-safety', '/ratings']) {
    const result = await request(page);
    assert.equal(result.status, 200, page);
    const html = await result.text();
    assert(html.includes('href="https://t.me/MiddlemenHub"'), page);
    assert(html.includes('href="mailto:Middlemenai01@gmail.com"'), page);
    assert(!/request (an )?account review|submit (your )?account|verified host accounts/i.test(html), page);
    if (page === '/') {
      assert(html.includes('middlemen-review-workspace.webp'));
      assert(html.includes('your AI tasks?'));
      assert(!html.includes('Discuss your AI project'));
    }
    if (page === '/accessibility') assert(html.includes('middlemen-review-access-tools.webp'));
  }
  const retired = await request('/account-owners', { redirect: 'manual' });
  assert.equal(retired.status, 307);
  assert.equal(retired.headers.get('location'), '/#contact');
  for (const path of ['/api/account', '/api/assessment']) {
    const result = await request(path, { method: 'POST', body: 'not a form' });
    assert.equal(result.status, 404, path);
  }
  assert.equal((await request('/legal/host-agreement')).status, 404);
  console.log('Direct contact, imagery, old-page redirect and retired intake checks passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
