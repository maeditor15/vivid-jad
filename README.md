# Vivid Jad, portfolio site (Next.js)

Portfolio for Asjad Ali (Vivid Jad), video editor. Edit Room design: grid paper,
cobalt and orange, and a blue wire that draws itself as you scroll.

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

- `app/layout.tsx`: fonts, the nav, and the blue wire SVG that every page shares.
- `components/Nav.tsx`: the top nav, which highlights the current page.
- `components/Engine.tsx`: starts the animation engine on each page change.
- `lib/engine.js`: the parallax, the blue wire, the tickers, the generated props, the portfolio data and filter, and the contact slate.
- `app/globals.css`: all of the styles.

## Common edits

- **Projects and categories:** edit the `PC` (categories) and `PJ` (projects) lists in `lib/engine.js`.
- **Toolkit apps on About:** edit the `APPS` list in `lib/engine.js`.
- **WhatsApp number:** search for `923192423938` across the project.
- **Text on a page:** edit that page's file in `content/`.
- **Wire path:** on Portfolio, About and Contact, the wire passes through every element that has a `data-wire="x,y"` attribute. On Home it follows the route in `buildCable()`.

Videos and Asjad's photo are placeholders for now. Put the real files in `public/` and swap them in.
