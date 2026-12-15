# Imadi Travel — Codex Project Handoff

This archive contains the source materials supplied for the Imadi Travel website project and earlier website prototypes for reference.

## Start here

1. Read `source-materials/original-uploads/Imadi - Website.pdf` for the company's supplied website content.
2. Inspect every image in `source-materials/original-uploads/`. These are original user-supplied image assets; identify the logo and brand artwork visually. Do not redraw, recolour, distort, or replace the approved logo.
3. Review `previous-prototypes/latest-site/` only to understand earlier attempts and reuse any suitable implementation or assets. The user has said the previous previews contain mistakes and are not approved final designs. Do not treat their layout as the design target.
4. The intended visual reference is the Oceavelle Framer website: https://oceavelle.framer.website/ . The user also supplied this Framer project link: https://framer.com/projects/Oceavelle-copy--weKjyqBpjSEKkOoAviak . The actual reference design should be inspected before coding; do not invent a generic travel template.

## Project requirements

- Build a polished, responsive Imadi Travel website that closely follows the Oceavelle reference's visual design, layout, typography hierarchy, image composition, spacing, navigation, animations and interactions.
- Adapt the reference to Imadi's real brand identity and supplied company content. Do not redesign the logo or invent a new brand identity.
- The company serves domestic and international travel, including individuals, families and corporate clients.
- The supplied company content describes three principal divisions: B2B Travel Solutions, Customised Leisure Travel, and Corporate and MICE Travel.
- The supplied content lists nine service categories: Hotel Booking; Air, Rail and Bus Ticketing; Visa Services; Transport Arrangements; Corporate Travel Solutions; MICE; FITs; Group Tours; Educational Travel Packages.
- Include appropriate pages/sections for Home, About, B2B Travel Solutions, Leisure Travel, Corporate & MICE, Services, Destinations, Packages, Contact and Travel Journal, using the supplied content as the factual source.
- Build an editable package system suitable for WordPress integration. Package fields should support title, cover image, destinations, duration, departure dates, prices by room sharing (quad/triple/double), travel options, inclusions, exclusions, itinerary, gallery, booking CTA and availability.
- Use the supplied Winter Expedition 2026–27 material as the initial package. Its dates are 25 Dec 2026–3 Jan 2027 and its route includes Kashmir / Neelum Valley / Shogran / Swat / Malam Jabba / Kalam. Extract prices and inclusions from the supplied artwork. Do not invent missing exclusions, itinerary details, cancellation policies or other facts.
- Do not claim the site is deployed or publicly hosted unless it actually is.

## Technical direction discussed

Preferred implementation: Next.js + TypeScript, custom CSS/Tailwind as useful, GSAP + ScrollTrigger for motion, responsive layouts, accessible interactions, SEO and performance optimization. Keep components reusable and prepare a clear path to WordPress-backed editable content/packages. Choose the best architecture after inspecting the design reference and the user's deployment constraints.

## Important quality rules

- Inspect the reference before implementing. If its live editor cannot be accessed, use the public reference and ask for screenshots only if essential details remain unavailable.
- Do not substitute a generic travel website design.
- Test desktop, tablet and mobile. Check navigation, links, animations, layout overflow, image loading and console errors.
- Treat previous prototypes as unapproved drafts, not as authoritative design.
- Keep all original source files intact.
