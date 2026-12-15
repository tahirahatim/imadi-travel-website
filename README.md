# Imadi Travel

Responsive Next.js website using the original Imadi artwork and supplied company content. The layout follows the editorial travel reference and includes dedicated pages for the company, three travel divisions, services, destinations, packages, contact and the travel journal.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` creates the production build. `npm run start` serves that build, and `npm run typecheck` checks TypeScript.

## Editing travel packages

Edit the records in `src/data/packages.ts`. Package data is separated from the reusable package card and includes a cover image, gallery, destinations, duration, departure date ranges, travel options, quad/triple/double prices, inclusions, exclusions, itinerary, availability and booking contact details. Add only confirmed information. The Winter Expedition record contains the supplied 2026–27 poster details; an itinerary and exclusions were not provided.

Original artwork and the supplied company PDF are retained in `source-materials/original-uploads/`. Public copies used by the website are in `public/images/`.

## WordPress content

The package model and presentation are separated so the data source can be replaced with a WordPress REST API or custom post type without rebuilding the package UI.
