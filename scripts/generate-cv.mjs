// Generates public/Shah-Meer-CV.pdf from src/data/profile.ts.
// Run after editing your details:  npm run cv
// Needs Playwright with Chromium installed locally (npx playwright install chromium).
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { profile, experience, projects, skills, education, certifications } from "../src/data/profile.ts";

const { chromium } = createRequire(import.meta.url)("playwright");

const out = fileURLToPath(new URL("../public/Shah-Meer-CV.pdf", import.meta.url));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "");

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  @page { size: A4; margin: 11mm 14mm; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: "Helvetica Neue", Arial, sans-serif; color: #15171a; font-size: 9.4pt; line-height: 1.36; }
  a { color: inherit; text-decoration: none; }
  header { border-bottom: 2px solid #0f8a6c; padding-bottom: 8px; margin-bottom: 6px; }
  h1 { font-size: 22pt; letter-spacing: -0.5px; }
  .role { font-size: 12pt; color: #0f8a6c; font-weight: 600; margin-top: 2px; }
  .contact { margin-top: 6px; color: #5d636b; font-size: 9pt; }
  .contact span + span::before { content: "·"; margin: 0 7px; color: #bbb; }
  h2 { font-size: 10pt; text-transform: uppercase; letter-spacing: 1.5px; color: #0f8a6c; margin: 10px 0 4px; }
  .item { margin-bottom: 7px; break-inside: avoid; }
  .row { display: flex; justify-content: space-between; gap: 12px; }
  .title { font-weight: 700; }
  .meta { color: #5d636b; font-size: 9pt; white-space: nowrap; }
  .sub { color: #5d636b; font-size: 9pt; }
  ul { padding-left: 14px; margin-top: 3px; }
  li { margin-bottom: 1px; }
  .skills div { margin-bottom: 3px; }
  .skills b { font-weight: 700; }
</style></head><body>
<header>
  <h1>${esc(profile.name)}</h1>
  <div class="role">${esc(profile.role)}</div>
  <div class="contact">
    <span>${esc(profile.location)}</span>
    <span><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></span>
    ${profile.phone ? `<span>${esc(profile.phone)}</span>` : ""}
    <span><a href="${esc(profile.linkedin)}">${esc(host(profile.linkedin))}</a></span>
    <span><a href="${esc(profile.github)}">${esc(host(profile.github))}</a></span>
  </div>
</header>

<h2>Summary</h2>
<p>${esc(profile.summary)}</p>

<h2>Experience</h2>
${experience.map((j) => `<div class="item">
  <div class="row"><div class="title">${esc(j.title)} — ${esc(j.company)}</div><div class="meta">${esc(j.period)}</div></div>
  <div class="sub">${esc(j.location)}${j.note ? ` · ${esc(j.note)}` : ""}</div>
  <ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
</div>`).join("")}

<h2>Projects</h2>
${projects.map((p) => `<div class="item">
  <div class="row"><div class="title">${esc(p.name)}</div><div class="meta">${esc(p.context)}</div></div>
  <p>${esc(p.description)}</p>
  <div class="sub">${p.tags.map(esc).join(" · ")}</div>
</div>`).join("")}

<h2>Skills</h2>
<div class="skills">${skills.map((g) => `<div><b>${esc(g.group)}:</b> ${g.items.map(esc).join(", ")}</div>`).join("")}</div>

<h2>Education</h2>
<div class="item">
  <div class="row"><div class="title">${esc(education.degree)}</div><div class="meta">${esc(education.year)}</div></div>
  <div class="sub">${esc(education.school)} · ${esc(education.grade)}</div>
  <p>${esc(education.details)}</p>
</div>

<h2>Certifications</h2>
${certifications.map((c) => `<div>${esc(c.name)} — ${esc(c.issuer)} · ${esc(c.year)}</div>`).join("")}
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html, { waitUntil: "load" });
await page.pdf({ path: out, format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log("Wrote", out);
