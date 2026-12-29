// Turns content.js into site/index.html. No packages needed: node build.mjs
import { writeFileSync } from "node:fs";
import c from "./content.js";

const PH = /\[(?=[^\]]*[A-Z])[A-Z0-9][A-Z0-9 ,&/-]*\]/g;
const isPh = (s) => !s || /^\[.*\]$/.test(s);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const t = (s) => esc(s).replace(PH, (m) => `<span class="ph">${m}</span>`);
const each = (a, f) => a.map(f).join("\n");

const { contact: k, credentials: cr, recognition: r } = c;
// Netlify gives the site's own address (or custom domain) in URL while it builds
const address = (process.env.NETLIFY && process.env.URL) || c.siteUrl;
const site = isPh(address) ? "" : address.replace(/\/$/, "");
const wa = `https://wa.me/${k.phone.replace(/\D/g, "")}`;

/* ---------- shapes: section points, services and project pictures ---------- */
const SHAPES = {
  circle: "M50 5a45 45 0 1 1 0 90 45 45 0 0 1 0-90Z",
  hex: "M44 6.500q6-3.500 12 0l29 17q6 3.500 6 10v33q0 6.500-6 10l-29 17q-6 3.500-12 0l-29-17q-6-3.500-6-10v-33q0-6.500 6-10Z",
  square: "M28 7h44q21 0 21 21v44q0 21-21 21H28Q7 93 7 72V28Q7 7 28 7Z",
  diamond: "M42 8q8-8 16 0l34 34q8 8 0 16L58 92q-8 8-16 0L8 58q-8-8 0-16Z",
  shield: "M45 6q5-3 10 0 14 8 30 9 6 .5 6 7v26c0 24-16 37-36 46q-5 2-10 0C25 85 9 72 9 48V22q0-6.500 6-7 16-1 30-9Z",
  penta: "M43 7q7-5 14 0l33 24q7 5 4.500 13l-13 39q-2.500 8-11 8h-41q-8.500 0-11-8l-13-39Q3 36 10 31Z",
  octa: "M34 6h32q5 0 8.500 3.500l16 16Q94 29 94 34v32q0 5-3.500 8.500l-16 16Q71 94 66 94H34q-5 0-8.500-3.500l-16-16Q6 71 6 66V34q0-5 3.500-8.500l16-16Q29 6 34 6Z",
  drop: "M50 5h33q12 0 12 12v33a45 45 0 1 1-45-45Z",
};
const shape = (name, icon) => `<svg class="shape" viewBox="0 0 100 100" aria-hidden="true"><path class="sh-base" d="${SHAPES[name]}"/><path class="sh-fill" d="${SHAPES[name]}"/><g class="sh-icon" transform="translate(29 29) scale(1.75)">${icon}</g></svg>`;

/* ---------- icon links in the About section ---------- */
const icon = (d) => `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">${d}</svg>`;
const jumps = [
  ["about-me", "About me", '<circle cx="12" cy="8" r="4"/><path d="M4 20.500c.6-4.200 3.800-6.500 8-6.500s7.400 2.300 8 6.500"/>'],
  ["education", "Education", '<path d="M12 4 1.800 9 12 14l10.200-5L12 4Z"/><path d="M6 11.200V16c1.500 1.700 3.500 2.500 6 2.500s4.500-.8 6-2.500v-4.800M22.200 9v6"/>'],
  ["training", "Training", '<path d="M12 6.500C10 5 7 4.500 3 4.500v13c4 0 7 .5 9 2 2-1.500 5-2 9-2v-13c-4 0-7 .5-9 2ZM12 6.500v13"/>'],
  ["skills", "Skills", '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h7M15 18h5"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="13" cy="18" r="2"/>'],
  ["services", "Services", '<rect x="3" y="7.500" width="18" height="12" rx="2"/><path d="M8.500 7.500V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.500M3 12.500h18M12 11.500v2.500"/>'],
  ["work", "Projects", '<path d="M4 4v16h16.500"/><path d="M8.500 16v-4M13 16V8M17.500 16V5.500"/>'],
  ["recognition", "Awards", '<circle cx="12" cy="9" r="5.500"/><path d="m8.500 13.500-1.500 7 5-2.500 5 2.500-1.500-7"/>'],
  ["contact", "Contact", '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.500 7 8.500 6.500L20.500 7"/>'],
];

const ICON = Object.fromEntries(jumps.map(([id, , d]) => [id, d]));
Object.assign(ICON, {
  scales: '<path d="M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6"/>',
  folder: '<path d="M3 6.500A1.500 1.500 0 0 1 4.500 5H9l2 2.500h8.500A1.500 1.500 0 0 1 21 9v9a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 18ZM8 13.500l2.500 2.500 5-5"/>',
  search: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="m15.500 15.500 5 5M8 12.500v-2M10.500 12.500v-5M13 12.500V9"/>',
  board: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 13l3-3 3 2 4-4.500M9 20.500h6M12 17v3.500"/>',
  star: '<path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1.100 5.900L12 16.800l-5.300 2.900 1.100-5.900L3.500 9.700l5.900-.8Z"/>',
});
const point = (name, icon) => `<div class="point">${shape(name, ICON[icon])}</div>`;

/* project pictures, drawn from simple shapes */
const art = {
  shield: `<circle cx="300" cy="70" r="90" class="a1"/><rect x="24" y="190" width="110" height="110" rx="28" class="a2" transform="rotate(-14 79 245)"/><path transform="translate(95 45) scale(2.1)" d="${SHAPES.shield}" class="a3"/><g class="a4"><circle cx="180" cy="125" r="15"/><path d="M148 196c0-24 13-40 32-40s32 16 32 40"/><circle cx="226" cy="150" r="10"/><path d="M212 196c0-14 6-24 15-24s15 10 15 24"/></g>`,
  exam: `<circle cx="70" cy="80" r="70" class="a1"/><path transform="translate(255 170) scale(1.300)" d="${SHAPES.hex}" class="a2"/><rect x="110" y="38" width="172" height="222" rx="18" class="a3"/><g class="a4"><path d="m136 88 10 10 18-20M184 90h70M136 142l10 10 18-20M184 144h70M136 196l10 10 18-20M184 198h46"/></g>`,
  forum: `<path transform="translate(-10 150) scale(1.500)" d="${SHAPES.diamond}" class="a2"/><circle cx="320" cy="60" r="70" class="a1"/><circle cx="200" cy="150" r="62" class="a3"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((d) => `<circle cx="${(200 + 102 * Math.cos(d * Math.PI / 180)).toFixed(1)}" cy="${(150 + 102 * Math.sin(d * Math.PI / 180)).toFixed(1)}" r="17" class="a5"/>`).join("")}<g class="a4"><path d="M172 140h56M172 160h36"/></g>`,
};
const picture = (p) => p.image && !isPh(p.image)
  ? `<div class="pic art framed"><svg viewBox="0 0 400 275" aria-hidden="true"><circle class="a1" cx="338" cy="52" r="74"/><rect class="a2" x="6" y="176" width="92" height="92" rx="16" transform="rotate(-14 52 222)"/><path class="a4" d="M22 62V38a16 16 0 0 1 16-16h24M378 213v24a16 16 0 0 1-16 16h-24"/></svg><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" width="730" height="502" loading="lazy" decoding="async"></div>`
  : `<div class="pic art"><svg viewBox="0 0 400 300" aria-hidden="true">${art[p.art] || art.shield}</svg></div>`;

/* ---------- shared pieces ---------- */
const rows = (items, cls = "") => `<ol class="rows ${cls}">${each(items, (e) => `<li><span class="yr">${e.year}</span><div><span class="rt">${t(e.title)}</span> <span class="ro">${t(e.org)}</span></div></li>`)}</ol>`;
const nav = [["about", "About"], ["services", "Services"], ["work", "Projects"], ["credentials", "Credentials"], ["recognition", "Recognition"], ["contact", "Contact"]];
const field = (id, label, input, optional) => `<div class="field"><label for="${id}">${label}${optional ? " <span>(optional)</span>" : ""}</label>${input}${optional ? "" : `<p class="err" id="${id}-err"></p>`}</div>`;
const cv = isPh(c.cv)
  ? `<button type="button" class="btn ghost" id="cv-missing" aria-describedby="cv-note">Download CV</button>`
  : `<a class="btn ghost" href="${esc(c.cv)}" download>Download CV</a>`;

const person = {
  "@context": "https://schema.org", "@type": "Person",
  name: c.name, jobTitle: c.title, description: c.seo.description,
  email: `mailto:${k.email}`, telephone: k.phone, sameAs: [k.linkedin],
  ...(site && { url: `${site}/` }),
  ...(site && !isPh(c.photo) && { image: `${site}/${c.photo}` }),
  ...(!isPh(c.location) && { address: c.location }),
  alumniOf: cr.degrees.map((d) => ({ "@type": "CollegeOrUniversity", name: d.org })),
  award: [r.featured, ...r.items].map((a) => `${a.title}, ${a.org}, ${a.year}`),
  knowsAbout: c.services.groups.flatMap((g) => g.items.map((s) => s.title)),
};

const html = `<!DOCTYPE html>
<!-- Generated by build.mjs. Edit content.js, not this file. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.seo.title)}</title>
<meta name="description" content="${esc(c.seo.description)}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${esc(c.seo.title)}">
<meta property="og:description" content="${esc(c.seo.description)}">
<meta property="og:locale" content="en_US">
<meta property="og:image" content="${site ? `${site}/` : ""}images/share-preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`Portrait of ${c.name}, ${c.title}`)}">
<meta name="twitter:card" content="summary_large_image">
${site ? `<link rel="canonical" href="${site}/">\n<meta property="og:url" content="${site}/">\n` : ""}<meta name="theme-color" content="#0F1B2D">
<link rel="icon" href="images/favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/source-serif-4.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/ibm-plex-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="style.css">
<script>{const r=document.documentElement;let t;try{t=localStorage.getItem("theme")}catch{}r.classList.add("js");r.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}</script>
<script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top" id="top">
  <div class="wrap">
    <a class="brand" href="#top">${esc(c.name)}</a>
    <button type="button" class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">
      <ul>${nav.map(([id, n]) => `<li><a href="#${id}">${n}</a></li>`).join("")}<li class="nav-cta"><a class="btn" href="#contact">Request a consultation</a></li></ul>
    </nav>
    <button type="button" class="theme-btn" aria-label="Dark mode" aria-pressed="false" title="Switch between light and dark"><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.500 10.500z"/></svg><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/></svg></button>
  </div>
</header>

<main id="main" tabindex="-1">
<section class="hero" aria-labelledby="name">
  <div class="wrap">
    <div class="hero-head">
      <p class="hello">${t(c.greeting)}</p>
      <h1 id="name">${c.name.split(" ").map((w, i) => `<span style="--i:${i}">${t(w)}</span>`).join(" ")}</h1>
      <p class="role">${t(c.title)}</p>
    </div>
    <div class="portrait">
      <div class="card">
        ${isPh(c.photo) ? `<svg class="bust" viewBox="0 0 400 420" aria-hidden="true"><path d="M200 40c48 0 78 36 78 88 0 58-34 104-78 104s-78-46-78-104c0-52 30-88 78-88ZM20 420c4-92 52-142 128-158 32 26 72 26 104 0 76 16 124 66 128 158Z"/></svg><p class="photo-note">${t(c.photo)}</p>` : `<img src="${esc(c.photo)}" alt="Portrait of ${esc(c.name)}" width="720" height="940" fetchpriority="high">`}
      </div>
    </div>
    <p class="avail">${t(c.availability)}</p>
    <div class="hero-side">
      <p class="intro">${t(c.intro)}</p>
      <div class="actions"><a class="btn" href="#contact">Request a consultation<svg class="arrow" viewBox="0 0 20 16" width="20" height="16" aria-hidden="true"><path d="M1 8h17M12 2l6 6-6 6"/></svg></a>${cv}</div>
      ${isPh(c.cv) ? `<p class="cv-note" id="cv-note" role="status" hidden>The CV is not online yet: ${t(c.cv)}. Please <a href="#contact">contact me</a> and I will send it to you.</p>` : ""}
    </div>
  </div>
</section>

<div class="route">
<svg class="journey" aria-hidden="true"><path class="j-line"/><circle class="j-head" r="8"/></svg>

<section id="about" aria-labelledby="about-h">
  <div class="wrap"><nav class="jumps" aria-label="Go to a section">
    <ul>${jumps.filter(([id]) => !["training", "contact"].includes(id)).map(([id, n, d]) => `<li><a href="#${id}"><span class="ico">${icon(d)}</span>${n}</a></li>`).join("")}</ul>
  </nav></div>
  <div class="wrap sec" id="about-me">
    ${point("circle", "about-me")}
    <div class="body">
      <h2 id="about-h">About me</h2>
      <div class="about-text">${each(c.about.text, (p) => `<p>${t(p)}</p>`)}</div>
      <ul class="facts">${c.about.facts.map((f, i) => {
        const inner = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${SHAPES[["circle", "hex", "octa"][i % 3]]}"/></svg><span class="fx-t"><strong>${t(f.value)}</strong> <span>${t(f.label)}</span>`;
        return f.opens ? `<li><button type="button" class="fx" id="awards-btn" aria-expanded="true" aria-controls="awards">${inner}<svg class="chev" viewBox="0 0 20 12" width="20" height="12" aria-hidden="true"><path d="m2 2 8 8 8-8"/></svg></span></button></li>` : `<li><div class="fx">${inner}</span></div></li>`;
      }).join("")}</ul>
      <div class="awards" id="awards" role="region" aria-labelledby="awards-h">
        <div class="aw-top"><h3 id="awards-h">Certificates of appreciation and awards</h3><button type="button" class="aw-close">Close</button></div>
        <ol>${[r.featured, ...r.items].sort((a, b) => b.year - a.year).map((e, i) => `<li style="--i:${i}"><span class="aw-yr">${e.year}</span><div><strong>${t(e.title)}</strong><span>${t(e.org)}</span></div></li>`).join("")}</ol>
      </div>
    </div>
  </div>
</section>

<section id="skills" class="mint" aria-labelledby="skills-h">
  <div class="wrap sec flip">
    ${point("hex", "skills")}
    <div class="body">
      <h2 id="skills-h">${t(c.skills.heading)}</h2>
      <div class="cols3">${c.skills.groups.map((g) => `<div class="skill"><h3>${t(g.name)}</h3><ul>${g.items.map((x) => `<li>${t(x)}</li>`).join("")}</ul></div>`).join("")}</div>
    </div>
  </div>
</section>

<section id="services" aria-labelledby="services-h">
  <div class="wrap sec">
    ${point("square", "services")}
    <div class="body">
      <h2 id="services-h">${t(c.services.heading)}</h2>
      <div class="services">${c.services.groups.flatMap((g) => g.items).map((x, i) => `<article class="service">${shape(["shield", "square", "hex", "diamond"][i % 4], ICON[["scales", "folder", "search", "board"][i % 4]])}<div><h3>${t(x.title)}</h3><p>${t(x.text)}</p><a class="ask" href="#contact" data-service="${esc(x.title)}">Request this service<span class="vh">: ${esc(x.title)}</span></a></div></article>`).join("\n")}</div>
    </div>
  </div>
</section>

<section id="work" class="mint" aria-labelledby="work-h">
  <div class="wrap sec flip">
    ${point("penta", "work")}
    <div class="body">
      <h2 id="work-h">${t(c.work.heading)}</h2>
      <div class="cols3">${each(c.work.projects, (p) => `<article class="project">${picture(p)}<h3>${t(p.title)}</h3><p class="meta">${t(p.client)}, ${p.year}</p><p>${t(p.text)}</p></article>`)}</div>
    </div>
  </div>
</section>

<section id="credentials" aria-labelledby="cred-h">
  <div class="wrap sec">
    ${point("shield", "education")}
    <div class="body">
      <h2 id="cred-h">${t(cr.heading)}</h2>
      <div id="education"><h3>Law degrees</h3><ul class="degrees">${cr.degrees.map((d) => `<li><strong>${t(d.title)}</strong><span>${t(d.org)}, ${d.year}</span></li>`).join("")}</ul></div>
      <div id="training"><h3>Professional training</h3>${rows(cr.training)}</div>
      <details><summary>Other certificates and earlier education</summary>${rows([...cr.certificates, ...cr.earlier])}</details>
    </div>
  </div>
</section>

<section id="recognition" class="mint" aria-labelledby="rec-h">
  <div class="wrap sec flip">
    ${point("octa", "recognition")}
    <div class="body">
      <h2 id="rec-h">${t(r.heading)}</h2>
      <div class="feature">${shape("circle", ICON.star)}<div><p class="f-title">${t(r.featured.title)} ${r.featured.year}</p><p>${t(r.featured.org)}</p></div></div>
      <details><summary>Certificates of appreciation</summary>${rows(r.items)}</details>
    </div>
  </div>
</section>

<section id="contact" class="night" aria-labelledby="contact-h">
  <div class="wrap sec">
    ${point("drop", "contact")}
    <div class="body contact">
      <div>
        <h2 id="contact-h">${t(k.heading)}</h2>
        <p>${t(k.text)}</p>
      <dl class="ways">
        <div><dt>Email</dt><dd><a href="mailto:${esc(k.email)}">${esc(k.email)}</a></dd></div>
        <div><dt>Phone</dt><dd><a href="tel:${esc(k.phone)}">${esc(k.phoneDisplay)}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a href="${wa}" rel="noopener">Start a chat</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href="${esc(k.linkedin)}" rel="noopener">View my profile</a></dd></div>
        <div><dt>Location</dt><dd>${t(c.location)}</dd></div>
      </dl>
    </div>
    <div class="sheet">
      <form id="form" method="post"${isPh(c.formEndpoint) ? "" : ` action="${esc(c.formEndpoint)}"`} data-email="${esc(k.email)}" data-wa="${wa}">
        <noscript><p>This form needs JavaScript. Please use the email address or phone number on this page.</p></noscript>
        ${field("f-name", "Name", `<input id="f-name" name="name" autocomplete="name" required aria-describedby="f-name-err">`)}
        ${field("f-email", "Email", `<input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="f-email-err">`)}
        ${field("f-org", "Organization", `<input id="f-org" name="organization" autocomplete="organization">`, true)}
        ${field("f-service", "Service needed", `<select id="f-service" name="service" required aria-describedby="f-service-err"><option value="">Choose a service</option>${c.services.groups.flatMap((g) => g.items).map((s) => `<option>${esc(s.title)}</option>`).join("")}<option>Not sure yet</option></select>`)}
        ${field("f-message", "Message", `<textarea id="f-message" name="message" rows="5" required aria-describedby="f-message-err"></textarea>`)}
        <button class="btn" type="submit">Request a consultation</button>
        <p class="form-wait" role="status"></p>
      </form>
      <div class="done" tabindex="-1" hidden>
        <h3></h3><p class="done-text"></p>
        <div class="actions"><a class="btn" data-by="email">Send by email</a><a class="btn ghost" data-by="wa" rel="noopener">Send on WhatsApp</a></div>
        <button type="button" class="link" data-edit>Edit the message</button>
      </div>
    </div>
    </div>
  </div>
</section>
</div>
</main>

<footer class="night"><div class="wrap"><p>${t(c.footerNote)}</p><p>© <span id="yr">${new Date().getFullYear()}</span> ${esc(c.name)}</p></div></footer>
<script src="script.js" defer></script>
</body>
</html>
`;
writeFileSync(new URL("./site/index.html", import.meta.url), html);
const left = [...new Set(JSON.stringify(c).match(PH) || [])];
console.log("Built site/index.html");
console.log(left.length ? `Placeholders still to fill in (${left.length}):\n  ${left.join("\n  ")}` : "No placeholders left.");
