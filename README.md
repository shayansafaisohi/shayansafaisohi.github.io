# shayansafaisohi.github.io

Personal portfolio — AI automation & full-stack development, built with Next.js as a static export for GitHub Pages.

## Structure

Next.js (App Router, TypeScript) with `output: 'export'`: `npm run build` writes a fully static site to `out/`, with the Persian (default) text already in `out/index.html`.

| Path | What it is |
| --- | --- |
| `app/layout.tsx` | `<html lang="fa" dir="rtl">`, metadata (title, description, Open Graph, Twitter), JSON-LD, fonts |
| `app/page.tsx` | The page, assembled from the sections in `components/` |
| `app/globals.css` | Custom (non-Tailwind) styles, then the Tailwind layers |
| `components/` | Header, Hero, Projects, Skills, Process, Showcase, Footer, Chat, Background, Effects (pointer / scroll / particle effects) |
| `components/LanguageProvider.tsx`, `components/T.tsx` | Language state (saved in `localStorage`), `lang` / `dir` switching, translated strings |
| `data/i18n/<lang>.json` | All page strings in the 9 languages; `data/landmarks.json` holds each language's flag, country name and background photo |
| `data/projects.ts`, `data/site.ts` | Project cards (icons, chips, demo links), contact links, chat endpoint, marquee list |
| `public/assets/showcase.mp4`, `public/assets/showcase-poster.jpg` | Project showcase video and its poster frame |
| `public/assets/resume-<lang>.pdf` | One-page resume in each of the 9 site languages, linked from the nav for the current language |
| `public/assets/og-image.jpg` | Link-preview image (Open Graph / Twitter card) |
| `public/sitemap.xml`, `public/robots.txt` | For search engines; `public/.nojekyll` keeps GitHub Pages from hiding `_next/` |
| `tools/showcase/` | Source scene and renderer for the showcase video |
| `tools/cv/` | HTML sources and build script for the resumes and the preview image |
| `tools/chat-worker/` | Cloudflare Worker behind the AI chat assistant |

## Build and local preview

```bash
npm install
npm run build
python3 -m http.server 5517 -d out
```

Then open http://localhost:5517. `npm run dev` runs the development server instead.
The chat assistant only answers on the real domain (the Worker accepts requests from the site's origin only).

Tailwind (v3, `tailwind.config.js`) is part of the build; no separate step.

## Re-rendering the showcase video

The video is rendered frame-by-frame from `tools/showcase/scene.html` in headless Chrome and encoded with ffmpeg.
Needs Node.js, Google Chrome, `puppeteer-core` and an ffmpeg binary:

```bash
cd tools/showcase
npm install puppeteer-core@23
FFMPEG=/path/to/ffmpeg node render.js video ../../public/assets/showcase.mp4 30
```

`node render.js preview 2.5 9.4` writes PNG previews of single moments instead.

## Rebuilding the resumes and preview image

Edit `tools/cv/resume-<lang>.html` (one per site language) or `tools/cv/og.html`, then from the repo root:

```bash
npm install puppeteer-core@23
node tools/cv/build.js
```

It writes the nine PDFs and `public/assets/og-image.jpg`, and warns if a resume no longer fits on one page.

## AI chat assistant

The chat widget posts to a Cloudflare Worker (`tools/chat-worker/`) that answers with Claude (`CLAUDE_MODEL` / `CLAUDE_EFFORT` in its `wrangler.toml`, default Claude Haiku 5.5 at `medium`) using the `ANTHROPIC_API_KEY` secret set on the Worker in Cloudflare; when no key is set or Claude is unreachable, it falls back to a model on the free Workers AI allocation. No API key lives in the site.
The Worker only accepts requests from the site's origin and rate-limits per IP. Its system prompt holds the portfolio facts — update it when the content changes.

The Worker is connected to this repository with Cloudflare Workers Builds (root directory `tools/chat-worker`, watch path `tools/chat-worker/*`), so pushing a change under `tools/chat-worker/` to `main` redeploys it. To deploy by hand instead:

```bash
cd tools/chat-worker
npx wrangler login    # first time only
npx wrangler deploy
```

The Worker URL is set in `CHAT_ENDPOINT` in `data/site.ts`.
