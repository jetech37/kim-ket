// Browser tests for kimket.com, run against the files in this repo.
// Run: npm test   (uses the Playwright that is installed on the machine; nothing to install here)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = new URL("../", import.meta.url);
const SITE = "https://kimket.test";
const TYPES = { html: "text/html", css: "text/css", js: "text/javascript", jpg: "image/jpeg", png: "image/png", webp: "image/webp", svg: "image/svg+xml", json: "application/json" };

const browser = await chromium.launch();
let passed = 0, failed = 0;

async function open({ width = 1280, height = 900, overrides } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height } });
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.origin === SITE) {
      const path = u.pathname === "/" ? "index.html" : u.pathname.slice(1);
      try { return route.fulfill({ contentType: TYPES[path.split(".").pop()] || "application/octet-stream", body: readFileSync(new URL(path, ROOT)) }); }
      catch { return route.fulfill({ status: 404, body: "" }); }
    }
    if (u.host === "formspree.io") return route.fallback();
    return route.abort(); // fonts and other outside requests aren't needed
  });
  const page = await ctx.newPage();
  page.errors = [];
  page.on("pageerror", (e) => page.errors.push(e.message));
  page.mails = [];
  await page.exposeFunction("__mailSeen", (url) => page.mails.push(url));
  await page.addInitScript((o) => {
    window.__openMail = (url) => window.__mailSeen(url);
    if (o) window.SITE_OVERRIDES = o;
  }, overrides || null);
  await page.goto(SITE + "/");
  return page;
}
const mail = (url) => {
  const u = new URL(url);
  return { to: u.pathname, subject: u.searchParams.get("subject"), body: u.searchParams.get("body") };
};

async function test(name, fn) {
  try { await fn(); passed++; console.log("ok -", name); }
  catch (e) { failed++; console.log("not ok -", name, "\n  ", e.message.split("\n").join("\n   ")); }
}

await test("page loads with no script errors and the form lists every practice with its price", async () => {
  const p = await open();
  const cards = await p.$$eval(".svc", (els) => els.map((s) => [s.querySelector("h3").textContent.trim(), s.querySelector(".price").firstChild.textContent.trim()]));
  const opts = await p.$$eval('input[name="practice"]', (els) => els.map((i) => [i.value, i.nextElementSibling.textContent]));
  assert.equal(opts.length, cards.length + 1, "one choice per service card plus 'Not sure yet'");
  for (const [name, price] of cards) assert.ok(opts.some(([v, t]) => v === name && t.includes(price)), `${name} ${price} offered`);
  assert.equal(await p.locator("#days input").count(), 7);
  assert.equal(await p.locator("#times input").count(), 3);
  assert.deepEqual(p.errors, []);
});

await test("'Book reiki' on a service card chooses Reiki in the form", async () => {
  const p = await open();
  await p.locator(".svc", { hasText: "Reiki" }).locator(".svc-foot a").click();
  assert.equal(await p.locator('input[name="practice"]:checked').getAttribute("value"), "Reiki");
  assert.ok(await p.locator("#book-fields").isVisible());
  assert.match(await p.locator("#summary").textContent(), /Reiki/);
});

await test("missing choices are explained in plain words, one at a time", async () => {
  const p = await open();
  await p.click("#send-btn");
  assert.match(await p.locator("#form-status").textContent(), /choose a practice/);
  await p.locator('label.choice', { hasText: "Meditation" }).click();
  await p.click("#send-btn");
  assert.match(await p.locator("#form-status").textContent(), /in person or online/);
  await p.locator('label.choice', { hasText: "Online" }).click();
  await p.click("#send-btn");
  assert.match(await p.locator("#form-status").textContent(), /your name/);
  await p.fill("#name", "Ana Lee");
  await p.fill("#email", "not-an-email");
  await p.click("#send-btn");
  assert.match(await p.locator("#form-status").textContent(), /valid email/);
  assert.equal(p.mails.length, 0, "nothing sent while something is missing");
});

await test("a full booking request opens the email app with everything Kim needs", async () => {
  const p = await open();
  await p.locator('label.choice', { hasText: "Reiki" }).click();
  await p.locator('label.choice', { hasText: "In person" }).click();
  for (const d of ["Tue", "Thu"]) await p.locator("#days label", { hasText: d }).click();
  await p.locator("#times label", { hasText: "Evening" }).click();
  await p.check("#first");
  assert.equal(await p.locator("#summary").textContent(), "Your request: Reiki · In person · Tue, Thu · evening · first session");
  await p.fill("#name", "Ana Lee");
  await p.fill("#email", "ana@example.com");
  await p.fill("#phone", "555-0142");
  await p.fill("#message", "Sore shoulder.");
  await p.click("#send-btn");
  assert.equal(p.mails.length, 1);
  const m = mail(p.mails[0]);
  assert.equal(m.to, "kimsokun.ket@gmail.com");
  assert.equal(m.subject, "Booking request: Reiki · In person");
  for (const line of ["Name: Ana Lee", "Email: ana@example.com", "Phone: 555-0142", "Practice: Reiki ($90, 60 min session)", "Where: In person", "Days: Tue, Thu", "Time of day: Evening", "First session: Yes", "Sore shoulder."])
    assert.ok(m.body.includes(line), `body has "${line}"`);
  assert.match(await p.locator("#form-status").textContent(), /email app should open/);
});

await test("days and times are optional: they're sent as Flexible", async () => {
  const p = await open();
  await p.locator('label.choice', { hasText: "Not sure yet" }).click();
  await p.locator('label.choice', { hasText: "Online" }).click();
  await p.fill("#name", "Sam");
  await p.fill("#email", "sam@example.com");
  await p.click("#send-btn");
  const m = mail(p.mails[0]);
  assert.equal(m.subject, "Booking request: Not sure yet · Online");
  assert.ok(m.body.includes("Days: Flexible") && m.body.includes("Time of day: Flexible") && m.body.includes("First session: No"));
});

await test("'Ask a question' hides the booking choices and needs a question", async () => {
  const p = await open();
  await p.locator("label.seg", { hasText: "Ask a question" }).click();
  assert.ok(!(await p.locator("#book-fields").isVisible()));
  assert.equal(await p.locator("#send-btn").textContent(), "Send question");
  await p.fill("#name", "Jo");
  await p.fill("#email", "jo@example.com");
  await p.click("#send-btn");
  assert.match(await p.locator("#form-status").textContent(), /write your question/);
  await p.fill("#message", "Do you do couples yoga?");
  await p.click("#send-btn");
  const m = mail(p.mails[0]);
  assert.equal(m.subject, "Question from kimket.com");
  assert.ok(!m.body.includes("Practice:"), "no booking lines in a question");
  assert.ok(m.body.includes("Do you do couples yoga?"));
});

await test("with a Formspree ID it sends from the page instead, with a clear subject", async () => {
  const p = await open({ overrides: { formspreeId: "testform" } });
  let sent;
  await p.route("https://formspree.io/f/testform", async (route) => {
    sent = JSON.parse(route.request().postData());
    await route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: '{"ok":true}' });
  });
  await p.locator('label.choice', { hasText: "Yoga" }).click();
  await p.locator('label.choice', { hasText: "Online" }).click();
  await p.locator("#days label", { hasText: "Sat" }).click();
  await p.fill("#name", "Ana Lee");
  await p.fill("#email", "ana@example.com");
  await p.click("#send-btn");
  await p.waitForFunction(() => /on its way/.test(document.querySelector("#form-status").textContent));
  assert.equal(sent._subject, "Booking request: Yoga · Online");
  assert.equal(sent.email, "ana@example.com");
  assert.equal(sent.practice, "Yoga");
  assert.equal(sent.days, "Sat");
  assert.equal(p.mails.length, 0, "no email app when Formspree is set");
  assert.equal(await p.inputValue("#name"), "", "form cleared after sending");
});

await test("a failed Formspree send tells the visitor and offers Kim's email", async () => {
  const p = await open({ overrides: { formspreeId: "testform" } });
  await p.route("https://formspree.io/f/testform", (route) => route.fulfill({ status: 500, body: "" }));
  await p.locator("label.seg", { hasText: "Ask a question" }).click();
  await p.fill("#name", "Jo"); await p.fill("#email", "jo@example.com"); await p.fill("#message", "Hi");
  await p.click("#send-btn");
  await p.waitForFunction(() => /did not send/.test(document.querySelector("#form-status").textContent));
  assert.match(await p.locator("#form-status").textContent(), /kimsokun\.ket@gmail\.com/);
});

await test("with a calendar link, the booking button opens it and the form stays as an option", async () => {
  const p = await open({ overrides: { bookingUrl: "https://calendar.app.google/example" } });
  assert.equal(await p.getAttribute("#schedule-link", "href"), "https://calendar.app.google/example");
  assert.equal(await p.textContent("#schedule-link"), "Pick a time on my calendar");
  assert.ok(await p.locator("#request-link").isVisible());
});

await test("phone width: no sideways scrolling, and the choices fit", async () => {
  const p = await open({ width: 390, height: 844 });
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= 390));
  const box = await p.locator("#practices").boundingBox();
  assert.ok(box.width <= 390, "practice choices fit the screen");
  assert.deepEqual(p.errors, []);
});

await test("no accessibility violations (axe), on desktop and phone", async () => {
  const AXE = readFileSync(require.resolve("axe-core/axe.min.js", { paths: [new URL(".", ROOT).pathname] }), "utf8");
  for (const width of [1280, 390]) {
    const p = await open({ width, height: 900 });
    for (let y = 0; y < 12000; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(30); }
    await p.addScriptTag({ content: AXE });
    const v = await p.evaluate(async () => (await axe.run(document, { resultTypes: ["violations"] })).violations
      .map((x) => `${x.impact} ${x.id}: ${x.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(", ")}`));
    assert.deepEqual(v, [], `width ${width}`);
  }
});

await test("Kim's headshot opens the page; the About section shows her on the mat", async () => {
  const p = await open();
  const hero = await p.$eval(".hero-photo img", (i) => ({ src: i.currentSrc, ok: i.complete && i.naturalWidth > 0, alt: i.alt }));
  assert.ok(hero.ok, "hero photo loads"); assert.match(hero.src, /kim-headshot/); assert.ok(hero.alt.length > 5);
  const about = await p.$eval("#portrait img", (i) => i.getAttribute("src"));
  assert.equal(about, "photos/kim.jpg");
});

await test("structured data matches the visible services, prices and FAQ", async () => {
  const p = await open();
  const data = JSON.parse(await p.$eval("#structured-data", (s) => s.textContent));
  const services = data["@graph"].filter((n) => n["@type"] === "Service");
  const cards = await p.$$eval(".svc", (els) => els.map((s) => [s.querySelector("h3").textContent.trim(), s.querySelector(".price").firstChild.textContent.trim().replace("$", "")]));
  assert.deepEqual(services.map((x) => [x.name, x.offers.price]), cards);
  const faq = data["@graph"].find((n) => n["@type"] === "FAQPage");
  assert.equal(faq.mainEntity.length, await p.locator(".faq-item").count());
  assert.ok(data["@graph"].some((n) => n["@type"] === "Person" && n.name === "Kim Ket"));
});

await test("her videos show as thumbnails; YouTube's player loads only when one is played", async () => {
  const p = await open();
  const cards = await p.$$eval(".video-play", (bs) => bs.map((b) => [b.dataset.id, b.getAttribute("aria-label")]));
  assert.equal(cards.length, 3);
  for (const [id, label] of cards) { assert.match(id, /^[\w-]{11}$/); assert.match(label, /^Play: /); }
  assert.equal(await p.locator("#videos iframe").count(), 0, "no YouTube player before a visitor presses play");
  await p.locator(".video-play").first().click();
  const src = await p.getAttribute("#videos iframe", "src");
  assert.equal(src, `https://www.youtube-nocookie.com/embed/${cards[0][0]}?autoplay=1&rel=0`);
});

await test("link previews use a 1200x630 share card that exists", async () => {
  const p = await open();
  const url = await p.$eval('meta[property="og:image"]', (m) => m.content);
  const file = new URL(url).pathname.slice(1);
  readFileSync(new URL(file, ROOT));
  const size = await p.evaluate(async (f) => { const i = new Image(); i.src = f; await i.decode(); return [i.naturalWidth, i.naturalHeight]; }, "/" + file);
  assert.deepEqual(size, [1200, 630]);
  assert.equal(await p.$eval('meta[name="twitter:card"]', (m) => m.content), "summary_large_image");
});

await test("the skip link is fully hidden until a keyboard user reaches it", async () => {
  for (const width of [390, 1280]) {
    const p = await open({ width, height: 800 });
    assert.ok((await p.$eval(".skip", (a) => a.getBoundingClientRect().bottom)) <= 0, `${width}px: hidden`);
    await p.keyboard.press("Tab");
    const r = await p.$eval(".skip", (a) => [document.activeElement === a, a.getBoundingClientRect().top]);
    assert.ok(r[0] && r[1] >= 0, `${width}px: shown on Tab`);
  }
});

await test("robots.txt and sitemap.xml point search engines at kimket.com", async () => {
  const robots = readFileSync(new URL("robots.txt", ROOT), "utf8");
  const sitemap = readFileSync(new URL("sitemap.xml", ROOT), "utf8");
  assert.match(robots, /Sitemap: https:\/\/kimket\.com\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/kimket\.com\/<\/loc>/);
});

await browser.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
