# Version history: Kim Ket website

Notable changes, newest first, taken from the git history. The site has no version numbers; it publishes whenever `main` changes.

## 2026-12-24: trauma informed moved out of the spotlight

- At Jet's request, "trauma informed" is no longer one of the first things visitors see. The photo badge now says "Trained in Rishikesh", and the phrase is gone from the page descriptions, share card, Yoga card, About intro and footer. It stays lower down, in her certifications (moved below her Rishikesh and 200-hour trainings) and as the last FAQ question.

## 2026-12-24: sharper About photo

- The About photo is the new upscaled version: 1200px for sharp screens and 720px for the rest (was 600px).

## 2026-12-24 (released 2026-12-24)
- Kim's headshot, in an arched frame with a "Trauma informed" badge, replaces the line drawing at the top; About shows her on the mat. WebP and smaller JPEG versions for speed.
- Accessibility to WCAG AA: button and text contrast, a main landmark, a skip link, labelled navigation, underlined in-text links. axe reports zero violations.
- Search: `robots.txt`, `sitemap.xml`, and structured data generated from the page (Person, each service with its price, the FAQ).
- Three of her YouTube classes as tap-to-play cards in the YouTube section (YouTube loads only on play).
- A 1200×630 share card for link previews.
- The skip link no longer peeks out as a thin dark bar at the top of the page; the home-screen icon is 17 KB instead of 128 KB.
- Tests grow to 17, including an axe accessibility check.

## 2026-12-23
- **Booking request form** in place of the general contact form:
  - practice choices with prices, read from the service cards;
  - in person or online, preferred days and time of day, and first-session;
  - optional phone, a live summary, and an "Ask a question" mode;
  - "Book …" links preselect the practice;
  - email-app subject lines like "Booking request: Reiki · Online";
  - Formspree and calendar-link paths ready.
  
  The booking card stays in view beside the form on wide screens.
- First automated tests: `npm test`, 10 browser tests of the page and the form.
- Added `STATUS.md`, `STATUS_HISTORY.md` and this file. `_config.yml` replaces `.nojekyll` and keeps them, the README and the tests off the published site.

## 2026-12-22
- Kim's new headshot is her portrait and the link-preview image. The earlier mat photo stays in `photos/` for a future gallery.

## 2026-11-25
- Her portrait (a still from her video) in About, also used as the link-preview image.
- Linked her YouTube channel (@flowithkimket). Then added a "Practice with me anytime" section with her FlowithKimKet logo, and made the logo the site and home-screen icon.
- Listed payment options: Venmo, Cash App, Zelle.
- Added her training and certifications to About:
  - 500-hour RYT at Rishikesh Yogpeeth;
  - 200-hour RYTs in Fluid Yoga, SPA Yoga and Kidding Around Yoga;
  - Certified Trauma-Informed Yoga Teacher;
  - Integrative Ayurvedic Technician;
  - Reiki, on the path to Reiki Master.
  
  This also corrected "worked as a Reiki master". On wide screens the photo now sits at the top of About.
- Added an eight-question FAQ for first-time visitors.
- Prices are stated as the same in person or online; "teaching since 2016" replaces "more than ten years".
- Formspree messages get a "Session enquiry: …" subject, for when a form ID is added.

## 2026-11-24
- CNAME file removed and re-added while the domain was being connected (Jet).

## 2026-11-17
- kimket.com: CNAME, canonical URL and DNS steps in the README.

## 2026-11-16: first version
- Kim Ket website built from Jet's starter page:
  - yoga, Reiki, meditation and tarot services with prices;
  - an About section, booking, and a contact form (email-app fallback, optional Formspree);
  - a settings block for her details, with sections that hide until filled in.
