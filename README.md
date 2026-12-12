# NOIR — Specialty Coffee Concept

**NOIR** is a fictional premium specialty coffee shop concept and a multi-page portfolio project. It explores a warm-luxury editorial direction: walnut tones, cream surfaces, restrained bronze accents, expressive serif typography and a calm, mobile-first interface.

> “Больше, чем просто кофе.” / “More than just coffee.”

All venue details are demonstrational. NOIR is not a real coffee shop; placeholder contact details are not real, prices are not published, and the reservation form does not transmit or store information.

## Pages

- `/` — Home
- `/menu` — Menu with category filters
- `/about` — Concept and principles
- `/gallery` — Visual moodboard (third-party references, not venue photography)
- `/reservations` — Client-side demo form with validation only
- `/contacts` — Clearly marked fictional contact data

Russian and English are supported through the project language context.

## Stack

- React 18 + Vite
- JavaScript
- React Router 6
- CSS Modules and shared CSS design tokens
- GSAP + SplitType for restrained reveal motion
- Fontsource for locally bundled web fonts

## Typography and font licensing

- **Cormorant Garamond** — editorial display and headings; Christian Thalmann / Catharsis Fonts.
- **Manrope** — interface, body copy and controls; The Manrope Project Authors.

Both font families are distributed under **SIL Open Font License 1.1**, which permits embedding and redistribution with software subject to its conditions. Fontsource packages bundle the files into the site build; fonts are not fetched from Google Fonts at runtime.

Full license texts:
- `public/fonts/licenses/OFL-Cormorant-Garamond.txt`
- `public/fonts/licenses/OFL-Manrope.txt`

Source and attribution details: `THIRD_PARTY_NOTICES.md`.

## Images

Current photography is sourced from Unsplash and is labelled as visual mood/reference material. It must not be presented as documentary photography of NOIR. See `IMAGE_SOURCES.md` for asset URLs and licensing notes.

Menu product photography is intentionally not fabricated: each menu item has its own labelled placeholder until accurate product imagery is approved.

## Development

Requires Node.js 18+ and npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Project structure

```text
src/
  app/          application entry and root
  router/       six route definitions
  pages/        page components and page styles
  components/   layout and UI components
  features/     localization and animations
  data/         menu and concept data
  assets/styles shared design tokens and global styles
public/         favicon, social preview and font licenses
```

## Important demo limitations

- No booking backend or real reservation is connected.
- No personal data is submitted or stored by the demo form.
- Contact information and venue details are fictional placeholders.
- Menu prices remain unpublished rather than invented.
- Product-specific food photography remains to be produced.
