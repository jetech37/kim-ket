# Status: Kim Ket website

_Last updated: 2026-12-24_

## What this is

**https://kimket.com**, Kim Ket's website for yoga, Reiki, meditation and tarot, in person and online. It's a single static page published by GitHub Pages from this repo's `main` branch (`jetech37/kim-ket`, public).

- **Page:** everything is in `index.html`. Kim's adjustable details (email, Formspree form, booking link, YouTube, About photo, gallery photos, testimonials) are in the `SITE` settings block near the bottom; anything left empty stays hidden.
- **Images:** photos are in `photos/`; her FlowithKimKet logo and the site icons are in `assets/`.
- **Tests:** `npm install`, then `npm test` runs 17 browser tests, including an automated accessibility check (axe). They use the Playwright installed on the machine and run locally, not in GitHub Actions.

## Released 2026-12-24 (now live)

Released to kimket.com on 2026-12-24 at Jet's request ("release anything unreleased"); `main` was fast-forwarded from the `overnight/polish` branch. That branch is now fully contained in `main`, so it can be deleted with nothing lost; this session's GitHub access refuses branch deletion (HTTP 403), so Jet deletes it on GitHub to get back to `main` only. The `ambition/booking-request` branch is also fully contained in `main`. Its 17 tests passed before release, and the live page was checked in a browser afterwards with no errors. The FAQ was unchanged by this release.

1. **Booking request form:**
   - a visitor picks a practice with its price, in person or online, the days and time of day that suit them, and whether it's a first session;
   - they can add a phone number and a note, see a summary, and send;
   - an "Ask a question" mode covers everything else, and the "Book …" links preselect the practice;
   - for now it sends through the visitor's email app; it switches to Formspree or her calendar link once those exist.
2. **Kim at the top of the page:** her headshot, in an arched frame with a "Trained in Rishikesh · teaching since 2016" badge, replaces the generic line drawing. The About section now shows her on the mat.
3. **Accessibility:** every colour pair now passes WCAG AA (the main buttons were 3.96:1), and the page gains a main landmark, a skip link, labelled navigation and underlined in-text links. axe reports zero violations on desktop and phone.
4. **Her videos on the page (added 2026-12-24 morning):** three of her real YouTube classes appear under "Practice with me anytime": gentle yoga (23 min), a mindful flow (38 min) and sound healing for sleep (14 min). Each is a thumbnail with a play button; YouTube's player loads only when someone presses play. The list is `SITE.videos` and is easy to change.
5. **Link previews:** sharing kimket.com in a text or on social media now shows a 1200×630 card with her photo, name and practices (`assets/og-card.jpg`), not a tall cropped portrait.
6. **Search basics:**
   - `robots.txt` and `sitemap.xml`;
   - structured data (Kim as a Person, each service with its price, the FAQ), generated from what the page shows so it can't disagree with it.

Also live from before: credentials, FAQ, the YouTube section and payment methods.


**Tone (Jet, 2026-12-24):** "trauma informed" should not be front and center; it feels too Western for Kim's philosophy. It appears only in her certifications list and the last FAQ question. Keep it out of the hero, descriptions, share card, service cards and footer.
## What's next (needs Kim)

1. Her location for in-person sessions (town or area, studio or home visits). Then add it to the page and to the structured data.
2. A Google Calendar appointment-schedule link for `SITE.bookingUrl`.
3. A Formspree form ID for `SITE.formspreeId`, then send a test message.
4. Two or three real testimonials, and a few photos for the gallery.
5. Ask Kim about two things her channel suggests (not put on the site, because they'd be guesses):
   - **Sound healing:** she posts many sound-healing sessions, but it isn't one of the four services. Does she offer it, and at what price?
   - **Possible location:** one video mentions a "serenity class @ Prema Shala". Is that where she teaches in person?
6. Confirm the FAQ details that were written as placeholders:
   - whether she provides mats;
   - how her Reiki session runs;
   - whether she offers distance Reiki;
   - her rescheduling policy.

## Blocked or waiting on Jet

- **Enforce HTTPS:** kim-ket repo → Settings → Pages → **Enforce HTTPS**. `http://kimket.com` still loads without redirecting.
- **Kim's items:** collect items 1–6 above from Kim.

## Keeping this file

Rewrite this file when the project's status changes. Before rewriting, append the current version to `STATUS_HISTORY.md` under its date. Record notable changes in `VERSION_HISTORY.md`. These files, `README.md`, `package.json`, `package-lock.json` and `tests/` are kept off the published site by `_config.yml`.
