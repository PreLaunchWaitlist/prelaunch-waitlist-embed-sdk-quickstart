# PreLaunch Waitlist Embed SDK Quickstart

> **The fastest way to add a [waitlist form](https://prelaunchwaitlist.com) to your site.** 

This repository provides a complete, copy-paste working example of the [PreLaunch Waitlist Embed SDK](https://prelaunchwaitlist.com/docs/embed/). Use this to validate your startup idea in minutes with zero backend code. 

**Looking for the full integration guide?** View the [official documentation](https://prelaunchwaitlist.com/docs/embed/) for production deployment tips and advanced features.

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D24-brightgreen.svg)](.nvmrc)

---

## What's in this repo

| File / folder | Purpose |
|---|---|
| `index.html` | **Option A** — standalone page, open directly in any browser |
| `src/index.njk` | **Option B** — Eleventy template, built with `npm run build` |
| `.eleventy.js` | Eleventy config (input: `src/`, output: `_site/`) |
| `package.json` | Dev dependencies + scripts |
| `eslint.config.js` | ESLint 9 flat config |

The fictional demo product is **Beacon** — a hosted status-page tool for indie SaaS. Swap in your own copy and you have a production-ready waitlist page immediately.

---

## QuickStart — Option A: Plain HTML (zero setup)

> Ideal if you just want to see it working right now, or if you're already using a static file host (GitHub Pages, Netlify Drop, Cloudflare Pages direct upload, etc.).

1. **Clone the repo**

   ```bash
   git clone https://github.com/PreLaunchWaitlist/quickstart-embed.git
   cd quickstart-embed
   ```

2. **Get your Project ID**

   Sign in to the [PreLaunch Waitlist dashboard](https://app.prelaunchwaitlist.com/), open your project, and copy the **Project ID** shown at the top of the page.

3. **Drop in your Project ID**

   Open `index.html` and replace `YOUR_PROJECT_ID`:

   ```html
   PLW.init({
     projectId: 'YOUR_PROJECT_ID',  // ← paste here
     ...
   });
   ```

4. **Open in your browser**

   ```bash
   open index.html   # macOS
   # or just double-click the file
   ```

   That's it. Submit the form and check your dashboard — the subscriber appears instantly.

---

## QuickStart — Option B: Eleventy (11ty)

> Ideal if you want a starting point you can extend with layouts, blog posts, or data files.

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 24 (use `nvm use` if you have [nvm](https://github.com/nvm-sh/nvm))

### Steps

1. **Clone and install**

   ```bash
   git clone https://github.com/PreLaunchWaitlist/quickstart-embed.git
   cd quickstart-embed
   npm install
   ```

2. **Add your Project ID** — same as Option A above, but edit `src/index.njk`.

3. **Start the dev server**

   ```bash
   npm run dev
   # → http://localhost:8080
   ```

4. **Build for production**

   ```bash
   npm run build
   # output → _site/
   ```

Deploy the `_site/` folder to any static host (Netlify, Vercel, GitHub Pages, etc.).

---

## ⚙️ Advanced Configuration

The SDK supports custom success callbacks, error handling, and arbitrary metadata. For the full API reference and advanced configuration options, visit the **[Official Embed SDK Documentation](https://prelaunchwaitlist.com/docs/embed/#init-options)**.

---

## Customising the example

- **Copy** — all product copy lives in `index.html` (or `src/index.njk`). Search for `Beacon` and replace.
- **Colours** — the Tailwind config block at the top of each file defines the `brand` colour palette. Change `#0ea5e9` to your brand colour.
- **Extra fields** — add `name="fieldName"` to any input inside `#waitlist-form` and the SDK captures it automatically. See [custom fields docs](https://prelaunchwaitlist.com/docs/embed/#custom-fields).
- **Metadata** — tag subscribers with plan tier, A/B variant, etc. via the `metadata` option. See [metadata docs](https://prelaunchwaitlist.com/docs/embed/#metadata).

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Eleventy dev server with live reload |
| `npm run build` | Build to `_site/` for deployment |
| `npm run lint` | Run ESLint across all JS files |

---

## Contributing

Contributions, bug reports, and platform guides are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for how to get started.

---

## License

Apache 2.0 — see [LICENSE](LICENSE) for details.

---

> Built with ♥ using [PreLaunch Waitlist](https://prelaunchwaitlist.com) — the fastest way to validate your next idea.
