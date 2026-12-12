# MCC website — deployment and administration

## What's included
- Responsive Bootstrap 5 multi-page corporate website.
- Eleventy static-site generator.
- Decap CMS configuration for blog, news and knowledge content.
- SEO metadata, canonical URLs, robots.txt and generated sitemap.
- RFQ form configured to notify **info@mcontrolsco.com** via FormSubmit.
- Separate forum entry point at `https://forum.mcontrolsco.com/` (forum software is not bundled).
- Sample content that must be reviewed before production.

## Important before launch
1. Confirm the correct company contact details, phone and office address.
2. Review the privacy policy and terms with the business owner/legal adviser.
3. Test the enquiry form and activate FormSubmit's email verification message.
4. Remove the sample news placeholder before indexing.
5. Replace any illustrative project claims with verified, authorized information.
6. Configure Decap's GitHub OAuth backend. Do not expose GitHub secrets in frontend files.
7. Confirm Hostinger plan capabilities before attempting forum installation.

## Local development
Requires Node.js 20 or newer (recommended current LTS).

```bash
npm install
npm run serve
```
Open the local URL printed by Eleventy, normally `http://localhost:8080`.

Production build:
```bash
npm run build
```
The generated site is in `_site/`. Upload the CONTENTS of `_site/` to the document root, usually `public_html/`.

## Hostinger deployment — static site
1. Sign in to Hostinger hPanel.
2. Open Websites → Manage → File Manager.
3. Open the domain's document root (often `public_html`).
4. Back up or rename the existing site before replacing files.
5. Upload the contents of `_site/`, not the `_site` folder itself.
6. Confirm `index.html` is directly inside `public_html`.
7. Enable SSL/HTTPS in hPanel and force HTTPS only after certificate issuance.
8. Visit the homepage, nested pages, `/robots.txt` and `/sitemap.xml`.
9. In Hostinger, set a custom 404 page if the plan/panel exposes that option.

Do not overwrite an existing live site until a backup is downloaded and a rollback copy is available.

## GitHub Pages deployment
The repository's Pages workflow builds the Eleventy site and publishes `_site/` on pushes to `main`. Pull requests run the build without publishing. The repository's Pages source must be set to **GitHub Actions**.

For Hostinger instead, upload the contents of `_site/` to the domain document root after running `npm run build`. Do not upload `.env` files, credentials or customer data.

## Decap CMS
`src/admin/config.yml` uses GitHub backend as a starting point. Edit:
- `YOUR_GITHUB_USERNAME/mcc-website`
- branch name if different
- `base_url` and `auth_endpoint` to your chosen OAuth proxy

Decap CMS needs authenticated Git access. The OAuth service is a separate deployment/integration and is not supplied as a fake working endpoint here. For production, use a trusted OAuth service/provider integration, enforce MFA and restrict repository access. The admin UI will not be production-ready until OAuth is configured.

After configuration, build/deploy the generated website so `/admin/` is served. CMS commits update the source repository; a build/deploy workflow must publish the generated output.

## RFQ form
The form posts to `https://formsubmit.co/info@mcontrolsco.com`. On first submission, FormSubmit normally sends an activation/verification email to that mailbox. Click the activation link, then submit another test. Check spam/junk. This third-party service processes form data; review its terms/privacy and do not send confidential engineering files through it.

For stronger control, replace FormSubmit with a server-side PHP endpoint and database after confirming your Hostinger plan supports PHP and MySQL. Add server-side validation, CSRF protection, rate limiting, upload scanning and access controls before accepting file uploads.

## Forum
The forum link points to `forum.mcontrolsco.com`; it is not installed by this source package. Check your Hostinger package for PHP version, database, SSH and Composer access before installing Flarum. Discourse generally needs a VPS/Docker-compatible environment or managed hosting. Do not point the subdomain live until the forum is deployed and secured.

## SEO launch checklist
- Verify domain property in Google Search Console.
- Submit `https://mcontrolsco.com/sitemap.xml`.
- Add analytics only after consent/privacy review appropriate to your audience.
- Add unique page titles/descriptions and useful internal links.
- Use descriptive image alt text.
- Add real Organization details and approved logo.
- Test mobile layout and Core Web Vitals.
- Ensure no staging `noindex` or password protection remains.
- Do not publish thin, duplicate or unverified pages.

## Existing URLs and content
Existing technical articles are retained at their original `.html` URLs and are listed in the blog or knowledge hub. The former company-profile pages point to the consolidated About page; the old contact and blog index URLs point to their replacements. Invoice tools remain available as standalone pages.

## Known implementation notes
- Bootstrap CSS/JS are loaded from jsDelivr CDN; self-host them for stricter performance/control if desired.
- Sitemap generation uses `https://mcontrolsco.com`; update `.eleventy.js` if the production canonical domain changes.
- The site currently uses a static-first architecture. Forms and CMS authentication are external services/integrations, not features of plain HTML itself.
