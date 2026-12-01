# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js (App Router) frontend-only. Confirmações do pós ficam no navegador (localStorage); sem API/banco.

## Users

Primary: family and friends of the graduate, opening a shared WhatsApp/link invite on mobile. Job: understand when/where to go (culto, solenidade, pós) and confirm presence for the pós with nome + sobrenome.

Secondary: the graduate/host, who needs a durable list of confirmed pós guests in the database.

## Product Purpose

A digital military graduation invitation that presents ceremony details with dignity and captures pós RSVPs. Success = guests know the schedule and locations, and confirmed names are stored reliably in PostgreSQL.

## Positioning

A single polished invite page for Beatriz’s solenidade militar, with real photos, the pinned earth palette, and pós-only confirmation backed by Neon — not a generic Canva/template invite.

## Operating Context

Guests open the link on phones; host may check confirmations via the database (or a simple list endpoint). Locations open in Google Maps via the provided share links. Events on 10/12/2026: solenidade 19h, pós 21h; culto has a maps link (time undecided).

## Capabilities and Constraints

- Show date, locations, hours, and a personalized invitation message.
- Links: culto `https://share.google/91E6NCeo8Rjz46qrt`, pós `https://share.google/q0Ar1nFm5wNKgVg0W`, solenidade at Ginásio ASBAC (Brasília) with map affordance.
- RSVP **only for the pós**: capture nome and sobrenome on the frontend (localStorage on the guest device).
- No backend/database in this project.
- Undecided: exact culto time; exact personalized message wording (draft assumed until host edits); shared RSVP store if needed later (Forms/WhatsApp).

## Brand Commitments

- Color palette (binding): `#C4B297`, `#E4D9CA`, `#653F2A`, `#402D25`.
- Graduate photos supplied by the user (assets under Cursor project assets / project images).
- Tone: formal, solemn, celebratory military graduation — Portuguese copy.
- Assumed graduate first name from assets: Beatriz (full name not confirmed).

## Evidence on Hand

- Palette reference image.
- Portrait and group photos of the graduate in uniform.
- Printed-style solenidade card: 10/12/2026, 19h, Ginásio de Esportes do Clube ASBAC, SCE Sul Trecho 2 conjunto 31, Brasília-DF.
- Maps share links for culto and pós.
Do not fabricate ranks, institution names, or claims not supplied.

## Product Principles

1. Clarity of time and place first — guests should never guess the schedule.
2. Formal dignity over party-template glitter.
3. Pós confirmation is the only transactional moment; keep it short (nome + sobrenome).
4. Real photographs carry the emotional weight; UI stays quiet around them.
5. Keep the invite shareable as a static front experience.

## Accessibility & Inclusion

Mobile-first readable type and contrast on the cream/brown palette; keyboard-focusable form controls; respect `prefers-reduced-motion`.

