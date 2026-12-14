# quantumredoubt.com

The public website for Quantum Redoubt, an encrypted file vault. A static
[Astro](https://astro.build) site: no scripts, no cookies, no trackers, nothing
loaded from another host (`public/_headers` sets a CSP that enforces it).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

Cloudflare (Workers static assets, `wrangler.jsonc`) builds it from this repository: build command `npm run build`,
deploy command `npx wrangler deploy`, Node version from `.nvmrc`.

Installers are not hosted here: they go on the app's GitHub Releases, and the
download page links to them.

Content rules: only neutral, accurate claims. "Quantum" means ML-KEM key
exchange plus symmetric encryption at rest; the app has had no paid audit and
relies on public review. Each docs page summarizes a spec in the app's
repository; where they disagree, the spec wins.
