// Run on a local preview; never sends a message or submits real details.
const assert = require('node:assert/strict');
const base = new URL(process.argv[2] || 'http://127.0.0.1:3000');
assert(['localhost', '127.0.0.1'].includes(base.hostname));
const request = (p, options) => fetch(new URL(p, base), options);
const pages = {
  '/': ['AI tasking that includes disabled reviewers.', 'middlemen-review-workspace.webp', 'middlemen-review-access-tools.webp'],
  '/about': ['Making room for disabled reviewers', 'middlemen-review-workspace.webp', 'middlemen-review-access-tools.webp'],
  '/account-owners': ['How we vet a request', 'middlemen-task-review.webp', 'No login handover'],
  '/taskers': ['AI tasking for disabled and neurodivergent reviewers', 'middlemen-review-workspace.webp'],
  '/accessibility': ['middlemen-review-access-tools.webp'],
  '/catalogue': [], '/pricing': [], '/trust-safety': [], '/ratings': [],
};
(async () => {
  for (const [page, required] of Object.entries(pages)) {
    const result = await request(page);
    assert.equal(result.status, 200, page);
    const html = await result.text();
    for (const value of ['href="https://t.me/MiddlemenHub"', 'href="mailto:Middlemenai01@gmail.com"', ...required]) {
      assert(html.includes(value), page + ' missing ' + value);
    }
    assert(!/submit (your )?account|verified host accounts/i.test(html), page);
  }
  for (const p of ['/api/account', '/api/assessment']) {
    assert.equal((await request(p, {method:'POST', body:'not a form'})).status, 404, p);
  }
  for (const src of ['workspace','access-tools']) {
    const image = await request('/images/middlemen-review-' + src + '.webp');
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('content-type'), 'image/webp');
  }
  const extra = await request('/images/middlemen-task-review.webp');
  assert.equal(extra.status, 200);
  assert.equal(extra.headers.get('content-type'), 'image/webp');
  console.log('Inclusive tasking copy, vetting, contact, imagery and retired intake passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
