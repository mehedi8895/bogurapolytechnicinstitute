# Bogura Government Polytechnic Institute — Premium Redesign

Next.js + TypeScript institutional website concept for **বগুড়া সরকারি পলিটেকনিক ইন্সটিটিউট**.

## Verified source basis
Primary source: https://bogura.polytech.gov.bd/

Research confirmed, among other items:
- Official institute history: founded by Ford Foundation in 1955; academic activity began in 1962; current campus began in 1977.
- Current campus described by the official site as 18 acres.
- Current official home page exposes 9 technology/faculty groupings in its teacher directory.
- Official teacher directory currently reports 122 entries.
- Official contact page: Sherpur Road, Coloni, Bogura-5800; +8802588814060; bogra_poly@yahoo.com.
- Current principal shown on official/Directorate pages: মোঃ শফিকুল ইসলাম, Principal (In-Charge).

## Important data-integrity note
The project intentionally does **not** invent or synthesize missing teacher records. The `lib/data.ts` file contains a verified seed set from the currently indexed official teacher directory and the complete technology taxonomy. For a production CMS, the remaining teacher records should be ingested from all official pagination pages into the same schema before publishing the directory as a complete 122-entry dataset.

The campus hero image is the current official homepage image served from Bangladesh's government object storage.

The logo is deliberately represented as a neutral BPI mark in this package rather than fabricating an “official” logo asset. Replace it with the verified official institute logo asset before final production launch.

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Suggested production data layer
Use Supabase/PostgreSQL or another CMS with tables for:
- departments
- teachers
- officers
- staff
- notices
- news
- events
- gallery_items
- videos
- services
- admissions
- exams
- results
- important_links
- site_settings

Keep `lib/data.ts` as seed/fallback data only.
