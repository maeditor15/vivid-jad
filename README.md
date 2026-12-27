# Vivid Jad, portfolio site (Next.js)

Portfolio for Asjad Ali (Vivid Jad), video editor. A dark edit suite: real frames
from the work carry the colour, and a timeline along the bottom follows the scroll.

## Run it

Needs Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

To put it online, push this folder to GitHub and import it on Vercel (or Netlify). No settings are needed.

## Pages

| Route        | File                       | Markup                |
|--------------|----------------------------|-----------------------|
| `/`          | `app/page.tsx`             | `content/home.ts`     |
| `/portfolio` | `app/portfolio/page.tsx`   | `content/portfolio.ts`|
| `/about`     | `app/about/page.tsx`       | `content/about.ts`    |
| `/contact`   | `app/contact/page.tsx`     | `content/contact.ts`  |
| `/privacy`   | `app/privacy/page.tsx`     | `content/privacy.ts`  |

- `app/layout.tsx`: fonts, the nav, and the page timeline (`#rail`) that every page shares.
- `components/Nav.tsx`: the top nav, which highlights the current page.
- `components/Engine.tsx`: starts the page engine on each page change.
- `lib/engine.js`: the video players, the hero montage, the page timeline, the portfolio data and filter, and the contact form.
- `app/globals.css`: all of the styles.

## Common edits

- **Projects and categories:** edit the `PC` (categories) and `PJ` (projects) lists in `lib/engine.js`.
- **Toolkit apps on About:** edit the `APPS` list in `lib/engine.js`.
- **WhatsApp number:** search for `923192423938` across the project.
- **Text on a page:** edit that page's file in `content/`.
- **Hero frames:** edit the `HERO` list in `lib/engine.js`; the pictures are in `public/hero/` (`name.webp` 1600x900 and `name-s.webp` 400x225).
- **Zoom journey (Home):** each `.sc` section is one scene; scrolling moves the camera through them. `data-z` sets how near a piece is, so it rushes past sooner. With reduced motion on, Home is a normal page.
- **Page timeline:** every element with a `data-seg="Name"` attribute becomes a clip on it.

Short videos are in `public/media/` (`name.mp4`, plus a sharper `name.av1.mp4` for some) and listed in `HOST` in `lib/engine.js`. Long videos stream from Google Drive through `app/v/[id]/route.ts`. If Drive refuses (it has a download quota), the player falls back to Drive's own embed. Posters are in `public/thumbs/`.
