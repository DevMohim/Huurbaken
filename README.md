# Huurbaken – Lead Generation Platform

German-first lead-generation site for a fictional German property buyer that
purchases tenanted residential property directly from private owners. The main
conversion is a free, non-binding request for a valuation and purchase offer
(*unverbindliche Bewertung*).

> **Demo content:** the company, contact details, reviews and metrics in this
> project are fictional placeholders. The confirmation screen's expected
> response window (1–2 business days) is likewise a demo value configured in
> `lib/translations.ts`. Legal pages are clearly marked placeholders — all of
> this must be replaced before any real launch.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Lucide React icons
- React Hook Form + Zod (per-step and full-payload validation)
- Framer Motion (restrained section reveals and direction-aware funnel step
  transitions; `MotionConfig reducedMotion="user"` honors the OS
  prefers-reduced-motion setting)
- `next/font` (Inter), no analytics or third-party tracking

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Other scripts: `npm run lint`, `npm run build`,
`npm start`. No environment variables are required.

## Language

The UI defaults to German with a complete English switch (DE/EN in the
header). The choice is stored in the `huurbaken_locale` cookie, so it
**survives a refresh**: the root layout reads the cookie and server-renders
the selected language with a matching `<html lang>`. Reading a cookie in the
root layout makes all routes dynamically rendered (no static prerendering).

## Lead funnel

`src/components/LeadFunnel.tsx` drives a four-step accessible funnel:

1. **Immobilientyp** – property type cards
2. **Eckdaten** – PLZ, city, living area, rented units, annual net cold rent
   (with “Weiß ich gerade nicht”), condition
3. **Zeitrahmen** – sale timeline or price indication only
4. **Kontaktdaten** – salutation, name, email, phone, callback preference,
   notes, explicit privacy consent (unchecked by default)

Entered values are preserved between steps (back/continue re-hydrates from the
shared draft in `src/lib/lead-draft.tsx`). All UI strings live in
`src/lib/translations.ts` (`de` default, `en` switch).

On submit the complete payload is re-validated with
`src/lib/lead-schema.ts` and handed to the shared `data` state (an **array
of objects**) in `src/lib/data-context.tsx`, which persists it to the
browser's localStorage (`huurbaken_leads`) via `src/lib/lead-storage.ts`. A
client-generated reference ID (`HB-YYYY-XXXXXX`) and timestamp drive the
on-page confirmation with a localized summary and a link to the viewer.

## Viewing submitted applications

Open **`/admin/leads`** (also linked from the confirmation panel) to see the
`data` array from `DataProvider`: reference number, receive time and all
submitted details, with per-entry and “delete all” actions.

- Data lives only in this browser's localStorage – it is never sent to a
  server, so the page can only ever show the current browser's own entries
  and needs no login.
- Limitations: no sync between browsers/devices, clearing browser data
  deletes the entries, and the ~5 MB storage quota applies. This is not a
  multi-user admin backend; replace `src/lib/lead-storage.ts` with an API
  integration for production.

## Storage & data protection

- Applications are stored **locally in the browser** (`localStorage` key
  `huurbaken_leads`) via the small, replaceable module
  `src/lib/lead-storage.ts`; nothing is transmitted anywhere.
- No server-side lead storage, no cookies, no analytics or third-party
  requests.
- The storage module never throws on read (malformed entries are skipped);
  write failures (private mode, quota) surface as a translated inline error
  in the funnel.

## Legal

`/impressum` and `/datenschutz` render clearly marked **placeholder**
content. All company details and legal texts must be reviewed and replaced by
qualified counsel before publication. References to German law are phrased
cautiously and are not legal advice.

## Structure

```
src/
  app/
    page.tsx               # home: Hero, TrustStrip, LeadFunnel, ProcessSteps,
                           # ComparisonSection, AcquisitionProfile, CaseStudies,
                           # FaqSection (header/footer come from layout)
    layout.tsx             # providers, fonts, sticky header, footer
    admin/leads/page.tsx   # viewer for applications saved in localStorage
    datenschutz/ impressum/
  components/
    Header.tsx Hero.tsx TrustStrip.tsx LeadFunnel.tsx FacadeIllustration.tsx
    ProcessSteps.tsx ComparisonSection.tsx AcquisitionProfile.tsx
    CaseStudies.tsx FaqSection.tsx Footer.tsx
    LanguageSwitch.tsx AdminLeadsView.tsx legal.tsx
    lead-funnel/           # StepOne … StepFour + shared field styles
  lib/
    translations.ts        # central DE/EN dictionary (all sections)
    language-context.tsx   # locale state, persisted via cookie
    data-context.tsx       # shared `data` array (array of objects)
    lead.ts lead-schema.ts lead-draft.tsx
    lead-storage.ts        # localStorage persistence (replaceable)
    format.ts              # locale-aware lead summary
```

> Note: per project requirement the funnel validates client-side and persists
> in localStorage instead of the API-route intake described in AGENTS.md;
> swap `lead-storage.ts` for a route-handler/Server-Action integration when
> moving to production.
