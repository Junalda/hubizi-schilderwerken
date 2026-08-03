# HubIzi Schilderwerken

Premium, minimalistische website voor **HubIzi Schilderwerken** — een schildersbedrijf uit Waalwijk, gespecialiseerd in schilderwerk, meubelspuitwerk en professionele afwerking.

Gebouwd met [Astro](https://astro.build/). Baby blue voert de boventoon, met de logokleuren als spaarzame accenten en veel witruimte.

## Pagina's

- **Home** (`/`)
- **Diensten** (`/diensten`) met detailpagina's:
  - Schilderwerken (`/diensten/schilderwerken`)
  - Spuiten van objecten (`/diensten/spuiten-van-objecten`)
  - Afwerken (`/diensten/afwerken`)
- **Over ons** (`/over-ons`)
- **Contact** (`/contact`) — met contactformulier via Resend

## Projectstructuur

```
src/
  data/site.ts          # NAW, diensten, werkwijze, waarden, FAQ — centrale bron
  styles/global.css     # Baby-blue design tokens + basisstijlen
  components/            # Logo (inline SVG), Header, Footer, Seo, kaarten, etc.
  layouts/BaseLayout.astro
  pages/                 # Alle pagina's + api/contact.ts (Resend endpoint)
public/                  # favicon.svg, og-image.png, robots.txt
scripts/generate-assets.mjs  # OG-afbeelding & apple-touch-icon uit SVG
```

Alle inhoud staat in het Nederlands. Bedrijfsgegevens, diensten en teksten
worden centraal beheerd in [`src/data/site.ts`](src/data/site.ts).

## Ontwikkelen

```bash
npm install
npm run assets   # genereert public/og-image.png en apple-touch-icon.png
npm run dev      # start de dev-server op http://localhost:4321
npm run build    # productiebuild
npm run preview  # bekijk de build lokaal
```

## Contactformulier (Resend)

Het contactformulier verstuurt e-mails via [Resend](https://resend.com/).
Kopieer `.env.example` naar `.env` en vul de waarden in:

```
RESEND_API_KEY=...
CONTACT_FROM_EMAIL="HubIzi Schilderwerken <no-reply@hubizischilderwerken.nl>"
CONTACT_TO_EMAIL="info@hubizischilderwerken.nl"
```

> Het afzenderadres moet horen bij een geverifieerd domein in Resend.

## SEO

- `PaintingContractor` JSON-LD schema met adres en bedrijfsgegevens (via `Seo.astro`).
- Per dienst een `Service`- en `BreadcrumbList`-schema; op de homepage een `FAQPage`-schema.
- Automatische sitemap (`@astrojs/sitemap`) en `robots.txt`.
- KvK- en btw-nummer kunnen worden toegevoegd in `src/data/site.ts` (velden `kvk` / `vat`); ze verschijnen dan automatisch in het schema en de footer.

## Deploy

Geconfigureerd voor [Vercel](https://vercel.com/) via `@astrojs/vercel`. Zet de
Resend-omgevingsvariabelen in het Vercel-project.
