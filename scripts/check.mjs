import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(
  await readFile(path.join(root, "site.config.json"), "utf8"),
);
const pages = JSON.parse(
  await readFile(path.join(root, "src", "pages.json"), "utf8"),
);
const base = new URL(config.canonicalBase);
const paypal = new URL(config.paypalUrl);
assert.equal(paypal.protocol, "https:");
assert.equal(paypal.hostname, "www.paypal.com");
assert.equal(paypal.searchParams.get("hosted_button_id"), "BGPGYJMRE4XTQ");
if (config.instagramUrl) {
  const url = new URL(config.instagramUrl);
  assert.equal(url.protocol, "https:");
  assert.ok(["instagram.com", "www.instagram.com"].includes(url.hostname));
  assert.ok(
    url.pathname.split("/").filter(Boolean).length === 1,
    "Instagram must be the foundation profile",
  );
}
let linksChecked = 0;
for (const page of pages) {
  const html = await readFile(path.join(root, "dist", page.file), "utf8");
  assert.ok(!html.includes("{{"), `${page.file}: unresolved template`);
  assert.equal(
    (html.match(/<h1\b/g) || []).length,
    1,
    `${page.file}: exactly one main heading`,
  );
  assert.ok(html.includes('id="main"'), `${page.file}: main target missing`);
  assert.ok(
    html.includes('href="privacy.html"'),
    `${page.file}: privacy link missing`,
  );
  assert.ok(
    html.includes("info@motodreamzfoundation.org"),
    `${page.file}: contact missing`,
  );
  assert.ok(
    !/<iframe|pixel\.gif|googletagmanager|google-analytics|fonts\.googleapis/i.test(
      html,
    ),
    `${page.file}: unexpected third-party embed`,
  );
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, `${page.file}: duplicate IDs`);
  if (config.instagramUrl)
    assert.ok(
      html.includes(config.instagramUrl),
      `${page.file}: Instagram missing`,
    );
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = match[1].replaceAll("&amp;", "&");
    if (/^(?:https?:|mailto:|tel:)/.test(target)) continue;
    const [file, fragment] = target.split("#");
    const destination = file
      ? path.resolve(root, "dist", path.dirname(page.file), file)
      : path.join(root, "dist", page.file);
    assert.ok(destination.startsWith(path.join(root, "dist") + path.sep));
    await access(destination);
    if (fragment && destination.endsWith(".html")) {
      const content = await readFile(destination, "utf8");
      assert.ok(
        content.includes(`id="${fragment}"`),
        `${page.file}: missing anchor ${target}`,
      );
    }
    linksChecked++;
  }
  assert.ok(
    html.includes(
      new URL(page.file === "index.html" ? "./" : page.file, base).href,
    ),
  );
}
const donate = await readFile(path.join(root, "dist", "donate.html"), "utf8");
assert.ok(donate.includes(config.paypalUrl.replaceAll("&", "&amp;")));
console.log(
  `Passed: ${pages.length} pages, ${linksChecked} internal links/assets, PayPal destination, headings, metadata, privacy links, and no tracking embeds.`,
);
if (!config.instagramUrl)
  console.log(
    "PENDING: exact Instagram profile is still needed; email contact is shown instead of a guessed profile.",
  );
