# Status history: Kim Ket website

Earlier versions of `STATUS.md`, oldest first. Each time `STATUS.md` is rewritten, its previous text is appended here under the date it was replaced.

## Replaced 2026-12-23 (first version, written earlier that day)

_Last updated: 2026-12-23_

### What this is

**https://kimket.com**, Kim Ket's website for trauma-informed yoga, Reiki, meditation and tarot, in person and online. It's a single static page published by GitHub Pages from this repo's `main` branch (`jetech37/kim-ket`).

- **Page:** everything is in `index.html`. Kim's adjustable details (email, Formspree form, booking link, YouTube, portrait, gallery photos, testimonials) are in the `SITE` settings block near the bottom; anything left empty stays hidden.
- **Images:** photos are in `photos/`; her FlowithKimKet logo and the site icons are in `assets/`.

### Where it stands

- **Live** at kimket.com and www.kimket.com, with HTTPS working. GoDaddy's parking records are gone.
- **On the page:**
  - a hero and her headshot;
  - an About section with her story, her Rishikesh Yogpeeth training and a training and certifications list;
  - four services with prices (the same in person or online);
  - a "Practice with me anytime" section with her YouTube logo and link;
  - booking and contact, with Venmo, Cash App and Zelle listed;
  - an eight-question FAQ;
  - a YouTube link in the footer.
- **Contact form:** opens the visitor's own email app, addressed to kimsokun.ket@gmail.com. Formspree support is built in but not connected.
- **Booking:** "Request a time" leads to the contact form, because there's no booking link yet.
- **Hidden until filled in:** the gallery and the testimonials section.

### What's next

Mostly content from Kim:

1. Her location for in-person sessions (town or area, studio or home visits). Then add it to the page, plus the location details Google reads.
2. A Google Calendar appointment-schedule link for `SITE.bookingUrl`.
3. A Formspree form ID for `SITE.formspreeId`, then send a test message.
4. Two or three real testimonials, and a few photos for the gallery.
5. Confirm the details in the FAQ that were written as placeholders:
   - whether she provides mats;
   - how her Reiki session runs;
   - whether she offers distance Reiki;
   - her rescheduling policy.

### Blocked or waiting on Jet

- **Enforce HTTPS:** kim-ket repo → Settings → Pages → **Enforce HTTPS**. `http://kimket.com` still loads without redirecting.
- **Kim's items:** collect items 1–5 above from Kim.
- **Optional:** verify kimket.com in the GitHub account's Pages settings (a TXT record at GoDaddy).

### Keeping this file

Rewrite this file when the project's status changes. Before rewriting, append the current version to `STATUS_HISTORY.md` under its date. Record notable changes in `VERSION_HISTORY.md`. These files are kept off the published site by `_config.yml`.

## Replaced 2026-12-24 (replaced by the overnight polish version)

_Last updated: 2026-12-23_

### What this is

**https://kimket.com**, Kim Ket's website for trauma-informed yoga, Reiki, meditation and tarot, in person and online. It's a single static page published by GitHub Pages from this repo's `main` branch (`jetech37/kim-ket`).

- **Page:** everything is in `index.html`. Kim's adjustable details (email, Formspree form, booking link, YouTube, portrait, gallery photos, testimonials) are in the `SITE` settings block near the bottom; anything left empty stays hidden.
- **Images:** photos are in `photos/`; her FlowithKimKet logo and the site icons are in `assets/`.

### Where it stands

- **Live** at kimket.com and www.kimket.com, with HTTPS working. GoDaddy's parking records are gone.
- **On the page:**
  - a hero and her headshot;
  - an About section with her story, her Rishikesh Yogpeeth training and a training and certifications list;
  - four services with prices (the same in person or online);
  - a "Practice with me anytime" section with her YouTube logo and link;
  - booking and contact, with Venmo, Cash App and Zelle listed (see the booking request form below);
  - an eight-question FAQ;
  - a YouTube link in the footer.
- **Booking request form** (new 2026-12-23):
  - a visitor picks a practice (with its price), in person or online, the days and times that suit them, and whether it's their first session;
  - they can add a phone number and a note, and see a summary before sending;
  - an "Ask a question" mode covers everything else;
  - the "Book …" links on the service cards preselect the practice.
- **Where requests go:** for now the form opens the visitor's own email app, with a subject like "Booking request: Reiki · Online", addressed to kimsokun.ket@gmail.com. With a Formspree ID it sends from the page instead; with a calendar link, "Request a time" opens her calendar and the form stays as the alternative.
- **Tests:** `npm test` runs 10 browser tests of the page and the form, using the Playwright installed on the machine.
- **Hidden until filled in:** the gallery and the testimonials section.

### What's next

Mostly content from Kim:

1. Her location for in-person sessions (town or area, studio or home visits). Then add it to the page, plus the location details Google reads.
2. A Google Calendar appointment-schedule link for `SITE.bookingUrl`.
3. A Formspree form ID for `SITE.formspreeId`, then send a test message.
4. Two or three real testimonials, and a few photos for the gallery.
5. Confirm the details in the FAQ that were written as placeholders:
   - whether she provides mats;
   - how her Reiki session runs;
   - whether she offers distance Reiki;
   - her rescheduling policy.

### Blocked or waiting on Jet

- **Enforce HTTPS:** kim-ket repo → Settings → Pages → **Enforce HTTPS**. `http://kimket.com` still loads without redirecting.
- **Kim's items:** collect items 1–5 above from Kim.
- **Optional:** verify kimket.com in the GitHub account's Pages settings (a TXT record at GoDaddy).

### Keeping this file

Rewrite this file when the project's status changes. Before rewriting, append the current version to `STATUS_HISTORY.md` under its date. Record notable changes in `VERSION_HISTORY.md`. These files, `README.md`, `package.json` and `tests/` are kept off the published site by `_config.yml`.
