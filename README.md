# DM Golden — website

One-page marketing site for **DM Golden Marine Products Trading**, a BFAR-accredited live food fish exporter in the Philippines. The site shows the trade route from six wild fishing grounds, through a live holding and packing hub in Manila, to seafood buyers in six Asian markets. It also covers the live species on offer and has a quote request form.

The visual concept is called **Sunlit Routes**: the page descends through a sunlit water column, from the bright surface (hero and route map) down to the sea floor (contact). It uses soft caustic light, light shafts, a few rising bubbles and gold accents. A switch in the header (or the menu on smaller screens) turns animation off.

## Languages

| Language | URL | Notes |
|---|---|---|
| English | `/` | Source language |
| Mandarin Chinese / Putonghua | `/zh-CN` | Simplified Chinese, Mainland vocabulary |
| Taiwanese Mandarin / Guoyu | `/zh-TW` | Traditional Chinese, Taiwan vocabulary |
| Vietnamese | `/vi` | |

The language button in the header switches between them and keeps the visitor's place on the page. Every language is pre-rendered as a static page with its own `<html lang>`, title, description and hreflang alternates.

Species common names and place names are localized. Latin species names, port codes (MNL, HKG…), the BFAR license number and the "DM Golden" brand are never translated.

## Page sections

1. **Hero:** headline, intro, and an animated SVG route map (sourcing regions → Manila hub → export markets), with key figures underneath.
2. **Products:** 11 live species, filterable by Fish, Mollusks and Crustaceans.
3. **Sourcing:** the six fishing grounds and the Manila hub.
4. **Export board:** a departures-board list of the six markets.
5. **Credentials:** BFAR registration and license number.
6. **Contact:** quote request form and footer.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, React 19, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com), with design tokens in `src/app/globals.css`
- [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com): button, badge, card, input, textarea, label, toggle group, dropdown menu, sonner toasts
- Fonts via `next/font`: Playfair Display (display), Montserrat (body), JetBrains Mono (labels), plus Noto Serif/Sans SC and TC for Chinese
- Product and sourcing photos generated with OpenAI image generation through the Codex CLI, stored as WebP in `public/images/`

## Getting started

Requires Node.js 20+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also type-checks every translation)
npm run start    # serve the production build
npm run lint
```

## Project structure

```
src/
  app/
    (en)/            English root layout + page, served at /
    [lang]/          root layout + page for /zh-CN, /zh-TW, /vi
    globals.css      tokens, water-zone backgrounds, effects, locale typography
    icon.png         favicon, and apple-icon.png for phone home screens
  components/
    site/            page sections (hero, route-map, products, sourcing, export-board,
                     credentials, contact, header, language-switcher, …)
    ui/              shadcn/ui components
  i18n/
    config.ts        locales, language names, URL helpers
    get-dictionary.ts
    dictionaries/    en.ts (source) + zh-CN.ts, zh-TW.ts, vi.ts
  lib/
    data.ts          map coordinates, place codes, product list, license number
public/
  images/            product and sourcing photos (WebP)
  mark.webp          brand mark
```

## Editing content

- **Text, in any language:** edit `src/i18n/dictionaries/<lang>.ts`.
  - `en.ts` is the source of truth. The other files are typed against it, so `npm run build` fails if one is missing or has an extra key.
  - Headlines are written as `{ lead, accent, tail }`; `accent` is the phrase rendered in gold.
- **Products:** add an entry to `PRODUCTS` in `src/lib/data.ts` (`id`, Latin name, category). Then add the name under `species` in every dictionary, and add a photo at `public/images/products/<id>.webp` (4:3).
- **Places and routes:** coordinates are in `HUB`, `SOURCES` and `MARKETS` in `src/lib/data.ts`. Names are under `places` in each dictionary, keyed by code.
- **License number:** `LICENSE` in `src/lib/data.ts`.

### Adding a language

1. Add the locale to `locales` and `localeInfo` in `src/i18n/config.ts`.
2. Create `src/i18n/dictionaries/<locale>.ts` (`export default { … } satisfies Dictionary`) and register it in `get-dictionary.ts`.
3. If the language uses a new script, load a matching font in `src/components/site/root-document.tsx`. Add a `:lang()` rule in `globals.css` like the Chinese ones.

## Deployment

Hosted on Netlify. Every page is static. `metadataBase` (used for canonical and hreflang URLs) reads Netlify's `URL` environment variable and falls back to `http://localhost:3000` locally.

## Known gaps

- The quote form validates input and shows a confirmation, but **does not send anything yet**. Hooking it up to email is on the TODO list (see `CHANGELOG.md`).
- `LICENSE` in `src/lib/data.ts` is currently a placeholder value.

See [`CHANGELOG.md`](./CHANGELOG.md) for release notes.
