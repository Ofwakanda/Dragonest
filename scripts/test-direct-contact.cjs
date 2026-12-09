// Run on a local preview; never sends a message or submits real details.
const assert = require('node:assert/strict');
const base = new URL(process.argv[2] || 'http://127.0.0.1:3000');
assert(['localhost', '127.0.0.1'].includes(base.hostname));
const request = (p, options) => fetch(new URL(p, base), options);
const pages = {
  '/': ['AI tasking that includes disabled reviewers.', 'mm-tasking-backdrop', 'mm-backdrop-review', 'Simulator coming soon', 'mm-flow-vetting', 'mm-flow-access', 'mm-flow-review', 'mm-flow-labels', 'mm-flow-test', 'Account owner sections', 'Hiring reviewers for an AI team?', 'No account yet? Get signup help', 'href="/account-owners#coaching-pricing"', 'Taskers based in Austria, Canada, and the UK are ready to guide you.' ],
  '/ai-teams': ['AI team sections', 'Scope a pilot', 'id="services"', 'id="quality"', 'id="data"', 'id="pilots"', 'id="questions"', 'id="team-contact"', 'View a fictional example scorecard', 'Mutual NDA before confidential data', 'data processing agreement', 'Named, limited reviewer access', 'No unapproved downloads', 'suspected data incident', 'mm-service-pilot', '/images/future/annotation-example.webp'],
  '/training': ['Training Simulator', 'AI Task Training Course', 'Response Review &amp; Evidence', 'Professional Workflow Demonstration', 'Published listing rate'],
  '/about': ['Making room for disabled reviewers', 'mm-tasking-backdrop', 'mm-backdrop-about', 'New to AI tasking? We can help you onboard.', 'You create and verify your own account.', 'Ask Middlemen about signup' ],
  '/account-owners': ['How we vet a request', 'mm-backdrop-owners', 'No login handover', 'Get live guidance on AI tasks', 'screen sharing', 'We don’t take remote control', 'id="coaching-pricing"', '$59<!-- --> USD', '$79<!-- --> USD', 'minutes for one project', 'mm-service-coaching', 'mm-coach-stage', 'middlemen-3d-coach.webp', 'wearing a shirt that reads AI Training.', 'mm-service-signup', 'id="signup-help"', 'Get Outlier and other signup help on Telegram', 'You create and verify your own account.'],
  '/taskers': ['AI tasking for disabled and neurodivergent reviewers', 'mm-backdrop-remote', 'Simulator coming soon', 'Read the rule. Check the AI answer.', 'middlemen-simulator-case.webp', 'middlemen-simulator-feedback.webp'],
  '/accessibility': ['mm-backdrop-accessibility', 'Clear instructions. Time to read them.', 'middlemen-simulator-mobile.webp'],
  '/catalogue': ['mm-backdrop-catalogue'], '/pricing': [], '/trust-safety': ['mm-backdrop-trust', 'href="/ai-teams#data"'], '/ratings': [],
};
(async () => {
  for (const [page, required] of Object.entries(pages)) {
    const result = await request(page);
    assert.equal(result.status, 200, page);
    const html = await result.text();
    for (const value of ['href="https://t.me/MiddlemenHub"', 'href="https://wa.me/447446373886"', 'Chat on WhatsApp', 'href="mailto:Middlemenai01@gmail.com"', ...required]) {
      assert(html.includes(value), page + ' missing ' + value);
    }
    assert(/<html[^>]+class="dark"/.test(html), page + ' does not default to the new navy palette');
    if (page === '/') {
      const styles = [...html.matchAll(/<link\b[^>]+>/g)]
        .map(m => m[0]).filter(tag => /\brel="stylesheet"/.test(tag))
        .map(tag => tag.match(/\bhref="([^"]+\.css)"/)?.[1]).filter(Boolean);
      assert(styles.length > 0, 'no stylesheets found for home');
      const css = (await Promise.all(styles.map(p => request(p).then(r => r.text())))).join('');
      for (const image of ['01-home.webp','02-owners.webp','05-accessibility.webp','08-coaching.webp']) {
        assert(css.includes('/images/future/' + image), 'missing redesign asset in CSS: ' + image);
      }
    }
    if (page === '/about') {
      assert(/href="https:\/\/t\.me\/MiddlemenHub"[^>]*>Ask Middlemen about signup<\/a>/.test(html), 'About signup opens Middlemen Telegram');
    }
    if (page === '/account-owners') {
      assert(!html.includes('$150<!-- --> USD'), 'old coaching price still present');
      assert(/href="https:\/\/wa\.me\/447446373886"[^>]*>Ask about coaching on WhatsApp<\/a>/.test(html), 'coaching link opens the right WhatsApp chat');
      assert(/href="https:\/\/t\.me\/MiddlemenHub"[^>]*>Get Outlier and other signup help on Telegram<\/a>/.test(html), 'signup help goes straight to Middlemen Telegram');
    }
    if (page === '/training') {
      assert.equal((html.match(/>Coming Soon<\/span>/g) || []).length, 9, 'two training products and seven skills');
      assert.equal((html.match(/>Published listing rate<\/p>/g) || []).length, 7);
      assert(!/buy now|enroll now|open simulator/i.test(html));
      assert(!html.includes('The figures are USD examples from published listings'), 'removed training pay paragraph still present');
    }
    if (page === '/') {
      assert(!html.includes('id="project-progress"') && !html.includes('Project progress &amp; evidence'), 'standalone demo still present');
      assert(!/platform-(mercor|handshake)|\$99,000/i.test(html), 'unverified account screenshots or payout claims');
    }
    assert(!/middlemen-reviewer-simulator\.|chatgpt\.site/i.test(html), page + ' exposes private simulator');
    assert(!/submit (your )?account|verified host accounts/i.test(html), page);
    assert(!/middlemen-review-(workspace|access-tools)\.webp/.test(html), page);
  }
  const robots = await request('/robots.txt').then(r => r.text());
  for (const bot of ['OAI-SearchBot', 'OAI-AdsBot']) assert(robots.includes('User-Agent: ' + bot), bot);
  const sitemap = await request('/sitemap.xml').then(r => r.text());
  for (const path of ['/ai-teams', '/training']) assert(sitemap.includes('https://middlemen.online' + path), path);
  const oldTraining = await request('/ai-study', {redirect:'manual'});
  assert.equal(oldTraining.status, 308);
  assert.equal(new URL(oldTraining.headers.get('location'), base).pathname, '/training');
  for (const p of ['/api/account', '/api/assessment']) {
    assert.equal((await request(p, {method:'POST', body:'not a form'})).status, 404, p);
  }
  for (const file of [...['01-home','02-owners','03-taskers','04-about','05-accessibility','06-catalogue','07-trust','08-coaching','09-signup','10-pilot','annotation-example'].map(name => 'future/' + name + '.webp'), 'middlemen-3d-coach.webp', 'middlemen-task-review.webp', 'middlemen-remote-work.webp' , 'middlemen-live-coaching.webp', 'middlemen-first-application.webp', 'middlemen-team-pilot.webp', ...['case','feedback','mobile','coaching-bg','access-bg'].map(name => 'middlemen-simulator-' + name + '.webp'), ...['owners','about','accessibility','catalogue','trust'].map(name => 'middlemen-hero-' + name + '.webp')]) {
    const image = await request('/images/' + file);
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('content-type'), 'image/webp');
  }
  console.log('Inclusive tasking copy, vetting, contact, imagery and retired intake passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
