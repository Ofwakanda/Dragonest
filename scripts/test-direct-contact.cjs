// Run on a local preview; never sends a message or submits real details.
const assert = require('node:assert/strict');
const base = new URL(process.argv[2] || 'http://127.0.0.1:3000');
assert(['localhost', '127.0.0.1'].includes(base.hostname));
const request = (p, options) => fetch(new URL(p, base), options);
const progress = ['01-brief', '02-review', '03-findings', '04-revision', '05-retest'];
const pages = {
  '/': ['AI tasking that includes disabled reviewers.', 'mm-tasking-backdrop', 'mm-backdrop-review', 'Simulator coming soon', 'id="project-progress"', 'fictional task', 'href="/ratings#scorecards"' ],
  '/about': ['Making room for disabled reviewers', 'mm-tasking-backdrop', 'mm-backdrop-about' ],
  '/account-owners': ['How we vet a request', 'mm-backdrop-owners', 'No login handover'],
  '/taskers': ['AI tasking for disabled and neurodivergent reviewers', 'mm-backdrop-remote', 'Simulator coming soon'],
  '/accessibility': ['mm-backdrop-accessibility'],
  '/catalogue': ['mm-backdrop-catalogue'], '/pricing': [], '/trust-safety': ['mm-backdrop-trust'], '/ratings': [],
};
(async () => {
  for (const [page, required] of Object.entries(pages)) {
    const result = await request(page);
    assert.equal(result.status, 200, page);
    const html = await result.text();
    for (const value of ['href="https://t.me/MiddlemenHub"', 'href="mailto:Middlemenai01@gmail.com"', ...required]) {
      assert(html.includes(value), page + ' missing ' + value);
    }
    if (page === '/') {
      assert.equal((html.match(/class="mm-progress-scene"/g) || []).length, 5);
      for (const step of progress) assert(html.includes('/images/progress/' + step + '.svg'), step);
      assert(!/platform-(mercor|handshake)|\$99,000/i.test(html), 'unverified account screenshots or payout claims');
    }
    assert(!/middlemen-reviewer-simulator\.|chatgpt\.site/i.test(html), page + ' exposes private simulator');
    assert(!/submit (your )?account|verified host accounts/i.test(html), page);
    assert(!/middlemen-review-(workspace|access-tools)\.webp/.test(html), page);
  }
  for (const p of ['/api/account', '/api/assessment']) {
    assert.equal((await request(p, {method:'POST', body:'not a form'})).status, 404, p);
  }
  for (const file of ['middlemen-task-review.webp', 'middlemen-remote-work.webp', ...['owners','about','accessibility','catalogue','trust'].map(name => 'middlemen-hero-' + name + '.webp')]) {
    const image = await request('/images/' + file);
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('content-type'), 'image/webp');
  }
  for (const step of progress) {
    const image = await request('/images/progress/' + step + '.svg');
    assert.equal(image.status, 200, step);
    assert.match(image.headers.get('content-type'), /^image\/svg\+xml/);
  }
  console.log('Inclusive tasking copy, vetting, contact, imagery and retired intake passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
