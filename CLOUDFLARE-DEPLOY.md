# Middlemen on Cloudflare Workers

The `dragonest` Worker's Cloudflare Builds connection deploys pushes to
`Ofwakanda/Dragonest` on `main`. GitHub Actions only validates the build on
pull requests and on demand; it does not deploy or need Cloudflare secrets.

Set these production build settings on the existing Worker:

- Root directory: `/`
- Build command: `npm run build:worker`
- Deploy command: `npx wrangler deploy`

The repository config defines the generated entry point, static assets, and
existing Images and self-reference bindings. It does not declare custom domain
or zone routes. Do not commit API credentials or add them to logs.

For local testing with Node 22.12+:

```sh
npm ci
npm run build:worker
npx --no-install wrangler deploy --dry-run
npm run preview:worker
```

Run `node scripts/test-direct-contact.cjs http://127.0.0.1:8787` against the
local preview. Verify the logo and both accessibility images on the live
hostname before declaring a deployment complete.

Reference: https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
