# MotoDreamz Foundation website

A responsive, dependency-free static website for MotoDreamz Foundation Inc., owned by the personal GitHub account **graham51099** and published with GitHub Pages.

## Edit and preview

Requires Node.js 22+; Python is only needed for the suggested preview command.

```powershell
npm run build
npm run check
npm run preview
```

Open http://127.0.0.1:4173/. Edit page copy in `src/pages/`, presentation in `src/assets/styles.css`, and shared configuration in `site.config.json`. Rebuild after edits. The generated `dist/` directory is intentionally ignored by Git; GitHub Actions builds and deploys it.

## Donations and Instagram

PayPal checkout uses the foundation's supplied public hosted button ID `BGPGYJMRE4XTQ`. No API credentials are required or stored. The buttons open PayPal's hosted donation page. No payment fields, PayPal tracking pixel, external image buttons, or embedded checkout scripts are used.

`instagramUrl` controls all Instagram links centrally. If empty, a working email contact appears instead. Set it to the foundation's confirmed HTTPS Instagram profile URL and rebuild. External Instagram links open a new tab with `noopener noreferrer` and an accessible label.

## Domain

The site is served at https://motodreamzfoundation.org/. The domain is registered and its DNS is managed at Wix; only the website is hosted on GitHub Pages. Keep the Wix domain renewal enabled.

DNS at Wix:

- Root (`motodreamzfoundation.org`): four A records with the GitHub Pages addresses below.
- `www`: CNAME to `graham51099.github.io` (no repository path).
- MX, TXT, and `_domainkey`/`_dmarc`/`sg` records belong to email and domain verification. Do not change them for website work.

On GitHub the domain is set in this repository's **Settings > Pages > Custom domain**, and `canonicalBase` and `customDomain` in `site.config.json` match it.

Current GitHub Pages IPv4 addresses (verify against the linked docs before changing DNS):

```text
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

References: [GitHub custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), [GitHub domain verification](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages), [Wix external hosting](https://support.wix.com/en/article/connecting-a-wix-domain-to-an-external-site).

## Privacy and content

The privacy policy describes this site's implementation: GitHub Pages hosting; Google Workspace email; PayPal-hosted donations; no added analytics, cookies, tracking pixels, forms, accounts, or embedded social feeds. Keep it current if those practices change. It links to the service providers' policies. Foundation operations and recordkeeping practices should match the policy.

The mission and founding story come from the supplied Wix screenshots. No rider stories, statistics, endorsements, program results, tax-exemption promises, or donation-to-dollar claims have been invented. Unused Wix shop shipping/refund boilerplate and unverified social accounts are omitted. Donation inquiries are directed to the foundation's email.

## Artwork

`src/assets/logo.svg` is the website logo, recreated as vector paths from the clearer logo in the owner's supplied Wix screenshot. It preserves the rider, cross, and lettering, has a transparent background, and contains no embedded raster images or font dependencies. It stays sharp at any display size. The older 400-pixel `logo.jpg` from the verified PayPal page is retained as a reference but is no longer displayed. No third-party stock photography or AI-generated artwork is used in the final website.

## Deployment

Pushes to `main` run `.github/workflows/pages.yml`: build, check local links and required content, upload the artifact, and deploy to GitHub Pages. The repository's Pages source must be **GitHub Actions**. No backend or paid hosting plan is required; a public repository is needed for Pages on GitHub Free.
