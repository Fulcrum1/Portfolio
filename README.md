# guillaumetrapet.com

Personal portfolio of Guillaume Trapet, full-stack developer.
Built with **Next.js 15 (App Router) + React 19 + TypeScript**, exported as a static site.

## Pages

| Route | Content |
|---|---|
| `/` | Hero, about, professional and personal projects, contact |
| `/portfolio/` | Full path: experience, internships, education, tech stack. Printable as a resume (button or Ctrl+P) |
| `/hobbies/` | Hobbies and the July 2026 Japan trip: map of Japan, Hokkaido motorbike loop, photos per stop |
| 404 | Custom "page not found" |

English by default, French on demand; light and dark themes. Both choices are remembered in the browser.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm start          # serves ./out
```

## Where to change things

- `lib/content.ts`: every text (EN/FR), projects, experience, education, hobbies, trip stops and photo captions
- `public/photos/`: trip photos (`<stop>-<n>.jpg`, about 1600 px wide)
- `public/cv-guillaume-trapet.pdf`: **add your resume here** (the "Resume" links point to it)
- `public/og.png`: image shown when the link is shared (LinkedIn, email...)
- `app/globals.css`: the whole design (colors per theme at the top)
- `lib/maps.json`: coastlines for the maps (Natural Earth data, public domain)

## Deploy for free

The build is a plain static folder (`out/`), so any static host works. Recommended, in order:

1. **Vercel** (made by the Next.js team): push this folder to a GitHub repo, then "Add New Project" on vercel.com and import it. No settings to change. Every `git push` redeploys.
2. **Cloudflare Pages**: connect the GitHub repo, build command `npm run build`, output directory `out`.
3. **Netlify**: connect the repo, build command `npm run build`, publish directory `out`.
4. **GitHub Pages**: add a GitHub Actions workflow that runs `npm ci && npm run build` and publishes `out/` (template: "Next.js" in the Pages settings).

### Custom domain (guillaumetrapet.com at IONOS)

In the host's dashboard, add `guillaumetrapet.com` and `www.guillaumetrapet.com`, then in IONOS DNS create the records it asks for (usually an `A` record for the root domain and a `CNAME` for `www`). HTTPS certificates are issued automatically.

### Later, on a VPS

`npm run build`, then copy `out/` to the server and serve it with Nginx or Caddy (static files only, no Node process needed).
