import { readFile, writeFile, mkdir, cp, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(
  await readFile(path.join(root, "site.config.json"), "utf8"),
);
const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const instagramIcon =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.7" r=".9" fill="currentColor" stroke="none"/></svg>';
const brand =
  '<span class="brand-name">MotoDreamz</span><span class="brand-subtitle">Foundation Inc.</span>';
const social = config.instagramUrl
  ? `<a class="social-link" href="${escape(config.instagramUrl)}" target="_blank" rel="noopener noreferrer" aria-label="MotoDreamz Foundation on Instagram (opens in a new tab)">${instagramIcon}<span>Instagram</span></a>`
  : `<a class="social-link" href="mailto:${escape(config.email)}">Stay in touch by email</a>`;
const navigation = (active) =>
  ["Home", "About", "Donate"]
    .map((label) => {
      const file =
        label === "Home" ? "index.html" : `${label.toLowerCase()}.html`;
      return `<a href="${file}"${active === label.toLowerCase() ? ' aria-current="page"' : ""}${label === "Donate" ? ' class="nav-donate"' : ""}>${label}</a>`;
    })
    .join("");
const header = (
  active,
) => `<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header"><div class="container header-inner">
  <a class="brand" href="index.html" aria-label="MotoDreamz Foundation Inc. home">${brand}</a>
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav">Menu<span class="menu-lines" aria-hidden="true"></span></button>
  <nav id="main-nav" class="main-nav" aria-label="Main navigation">${navigation(active)}</nav>
</div></header>`;
const footer = `<footer class="site-footer"><div class="container">
  <div class="footer-top"><div><a class="brand footer-brand" href="index.html">${brand}</a><p class="footer-tagline">Faith in action.<br>Dreams in motion.</p></div>
  <div class="footer-contact"><p class="eyebrow">Let’s connect</p><a class="email-link" href="mailto:${escape(config.email)}">${escape(config.email)}</a><p>${escape(config.location)}</p>${social}</div>
  <div class="footer-links"><p class="eyebrow">Explore</p><a href="about.html">Our story</a><a href="donate.html">Support the mission</a><a href="privacy.html">Privacy policy</a><a href="accessibility.html">Accessibility</a></div></div>
  <div class="footer-bottom"><p>© ${new Date().getUTCFullYear()} ${escape(config.name)} All rights reserved.</p><p>Rooted in love. Driven by purpose.</p></div>
</div></footer>`;
const layout = await readFile(path.join(root, "src", "layout.html"), "utf8");
const pages = JSON.parse(
  await readFile(path.join(root, "src", "pages.json"), "utf8"),
);
const output = path.join(root, "dist");
await mkdir(output, { recursive: true });
await cp(path.join(root, "src", "assets"), path.join(output, "assets"), {
  recursive: true,
});
await writeFile(path.join(output, ".nojekyll"), "");
if (config.customDomain)
  await writeFile(path.join(output, "CNAME"), `${config.customDomain}\n`);
const tokens = {
  EMAIL: escape(config.email),
  PAYPAL_URL: escape(config.paypalUrl),
  POLICY_DATE: escape(config.policyDate),
  INSTAGRAM: social,
};
for (const page of pages) {
  let body = await readFile(
    path.join(root, "src", "pages", page.source),
    "utf8",
  );
  for (const [key, value] of Object.entries(tokens))
    body = body.replaceAll(`{{${key}}}`, value);
  const canonical = new URL(
    page.file === "index.html" ? "./" : page.file,
    config.canonicalBase,
  ).href;
  const data = {
    TITLE: escape(page.title),
    DESCRIPTION: escape(page.description),
    CANONICAL: escape(canonical),
    HEADER: header(page.active),
    FOOTER: footer,
    BODY: body,
    BODY_CLASS: page.active,
  };
  let html = layout;
  for (const [key, value] of Object.entries(data))
    html = html.replaceAll(`{{${key}}}`, value);
  await writeFile(path.join(output, page.file), html);
}
await writeFile(
  path.join(output, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", config.canonicalBase).href}\n`,
);
await writeFile(
  path.join(output, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages
    .filter((p) => p.file !== "404.html")
    .map(
      (p) =>
        `<url><loc>${escape(new URL(p.file === "index.html" ? "./" : p.file, config.canonicalBase).href)}</loc></url>`,
    )
    .join("")}</urlset>\n`,
);
console.log(
  `Built ${(await readdir(output)).length} entries in dist/ for ${config.canonicalBase}`,
);
