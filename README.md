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

## Connect the domain while keeping it at Wix

The initial deployment uses https://graham51099.github.io/motodreamz-foundation/. No domain or email DNS changes are made by this repository.

When ready to switch:

1. Export all DNS records from Wix, including MX, SPF, DKIM, DMARC, and Google verification records. Public DNS queries are not a complete backup.
2. Verify `motodreamzfoundation.org` under the personal GitHub account's **Settings > Pages**, adding GitHub's generated TXT record at Wix.
3. Add `motodreamzfoundation.org` in this repository's **Settings > Pages > Custom domain** before changing the web DNS.
4. Change `canonicalBase` to `https://motodreamzfoundation.org/` and `customDomain` to `motodreamzfoundation.org` in `site.config.json`, then push to main.
5. At Wix, replace only the root website A records with GitHub Pages' current documented addresses. Set the `www` CNAME to `graham51099.github.io` (no repository path). Remove conflicting root/`www` web records. Keep all email and verification records.
6. Wait for the DNS check and certificate, then enable **Enforce HTTPS** in GitHub Pages. Test both domain variants and send/receive email before canceling the Wix website plan. Keep Wix domain renewal enabled.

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

`src/assets/rider.png` is a cleaned interpretation of the rider silhouette from the owner's supplied screenshot, produced with the built-in image generation tool. The website wordmark is HTML/CSS. Replace the rider with the original logo export if an exact match is available.

Image prompt: “Extract only the small black airborne motocross rider-and-bike silhouette from the supplied website screenshot, preserve its pose, remove all browser UI and text, and use a transparent background.”

## Deployment

Pushes to `main` run `.github/workflows/pages.yml`: build, check local links and required content, upload the artifact, and deploy to GitHub Pages. The repository's Pages source must be **GitHub Actions**. No backend or paid hosting plan is required; a public repository is needed for Pages on GitHub Free.
