# PRD — Hanna Angelina Ashik's 1st Birthday Invitation Site

## Original Problem Statement
"Create a fun birthday website." → Refined into a celebratory invitation
landing page for Hanna Angelina Ashik's 1st birthday.

## Event Facts (source of truth)
- Honoree: **Hanna Angelina Ashik** — turning 1
- Date: **Friday, 22 May 2026**
- Function: **5:00 PM – 9:00 PM** (IST)
- Cake cutting: **6:00 PM**
- Venue: **Spicy Kitchen, Marathakara**
- Map: https://maps.app.goo.gl/gan5mUSHLbCjtqfF9?g_st=iw
- RSVP: not required (informational only)

## User Personas
- **Invited guests** — view event details, copy date to calendar, open map
- **Family / parents** — share link as digital invitation card

## Architecture
- Frontend-only React app (no backend logic required for this MVP)
- Static page, single route (`/`)
- Tech: React 19, Tailwind, framer-motion, canvas-confetti, lucide-react
- Fonts: Cormorant Garamond (serif), Outfit (sans), Caveat (script)
- Embedded Google Maps via `https://www.google.com/maps?q=Spicy+Kitchen+Marathakara&output=embed`
- Add-to-Calendar: client-side ICS file download (5:00 PM–9:00 PM IST → UTC)

## Sections Implemented
1. Fixed translucent **top nav** with anchor links
2. **Hero** — watercolor background, "Turning One!" script overline, baby name H1, tagline, floating pastel dots
3. **Countdown** — live Days/Hours/Minutes/Seconds to 22 May 2026 5 PM IST
4. **Event Details bento** — Date card, Cake card, Time card, Add-to-Calendar CTA (downloads `.ics` + confetti burst)
5. **Venue** — embedded Google Map + "Open in Maps" external link
6. **Photo Gallery** — 3-image asymmetric placeholder grid with caption "More sweet moments to come…"
7. **Footer** — "With love, The Ashik Family"
8. **Confetti** on page load + on Add-to-Calendar click

## What's Been Implemented (2026-05-17)
- Full responsive single-page invitation site
- Pastel storybook design system (cream / blush / sage)
- ICS calendar download
- Embedded map + external map link
- All interactive elements carry `data-testid`

## Backlog / Possible Enhancements
- P1: Replace placeholder gallery images with real photos of Hanna (user said they'd add)
- P1: Custom domain or short link for sharing
- P2: Optional RSVP form (currently disabled per user request)
- P2: Background music toggle (lullaby / celebration tune)
- P2: Guestbook / wishes wall (would need backend + MongoDB)
- P2: AI-generated birthday wish card per guest
- P2: Photo slideshow / lightbox modal

## Next Action Items
- User to share real photos of Hanna → swap into `Gallery.jsx` `GALLERY` array
- Optionally enable a wishes wall (backend required) if user wants engagement
