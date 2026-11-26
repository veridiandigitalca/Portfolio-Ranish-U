# Ranish Umasuthan — Personal Portfolio

A dark editorial single-page portfolio with an interactive metallic form, real project previews, expandable experience, the original résumé, and honest contact composition.

## Local setup

Use Node.js 22.12+ or Bun. Open the extracted project in VS Code:

```sh
npm install
npm run dev
```

Open the address Vite prints. Use a server rather than opening HTML with `file://`.

## Central configuration

Edit `src/lib/portfolio-config.ts`:

- `introEnabled`: cinematic opening, shown once per tab session and skipped for reduced motion.
- `motionEnabled`: sculpture movement and scroll entrances.
- `carnaticSectionEnabled`: false by default; true reveals the supplied musical background.
- `links`, `email`, `location`, `projects`, `education`: centralized factual information.
- `canonicalUrl`: leave empty until you know the real absolute HTTPS portfolio URL. Include the repository subpath for GitHub Pages.
- `contactEndpoint`: optional public form-service endpoint; never a private API key.

Section prose is in `src/components/portfolio/portfolio.tsx`. All layout, typography, colors and animations are in `src/styles.css`. The Three.js sculpture is loaded after hydration and uses CSS color tokens.

## Contact behavior and optional direct submission

By default, **Compose email** validates the name, email, subject, and message and opens a real populated draft addressed to `ranishumasuthan@gmail.com` in the visitor’s email app. The visitor sends it there. The website never claims to have delivered the draft. A direct email link is available too.

For direct delivery, create a form with a service such as Formspree, verify your receiving email, and paste the public endpoint into `contactEndpoint`. The website posts the fields and reports success only after a successful response. Turn on the provider’s spam filtering, rate limiting, and CAPTCHA if available. A hidden honeypot is already included, but provider-side protection is essential. No private key belongs in browser source. Direct delivery is not configured or verified until a real endpoint is supplied.

## Original résumé and authentic project images

The Lovable application serves CDN asset pointers from `src/assets`. The résumé is the supplied, unmodified PDF. The project images are actual screenshots of the two approved live websites, captured November 26, 2026 and presented in monochrome to preserve the no-green direction.

The portable ZIP includes local images under `public/images` and the original PDF under `public/documents/Ranish_Umasuthan_Resume.pdf`, with local relative URLs in the pointers. Replace these files by name, or update the corresponding pointer URLs.

## Deployment

### Lovable

The connected application uses TanStack Start, React, and TypeScript, preserving the platform architecture. Publish through Lovable. Saving source does not publish the website.

### Portable ZIP: GitHub Pages, Vercel, Netlify, or other static hosting

The ZIP is a router-independent React + TypeScript + Vite export of the same HTML/CSS/JavaScript experience, with local binary assets and no backend requirement. It contains only necessary source and assets, not repository metadata, dependencies or generated output.

```sh
npm install
npm run build
npm run preview
```

- **Vercel / Netlify:** use `npm run build` and output folder `dist`.
- **GitHub Pages:** deploy the contents of `dist` with GitHub Actions or a Pages publishing workflow. The relative Vite base supports repository subpaths.
- **Other static hosting:** upload `dist` contents. Section anchors need no server route rewrites.

Do not publish the raw source folder as a finished site: build it first. Dependencies are declared in `package.json`. Fonts load through Google Fonts head links with system fallbacks. External links need an internet connection.

## Search and social metadata

The homepage has a unique title, description, Open Graph and Twitter metadata, semantic headings and Person structured data. No invented public domain, preview image URL, or qualification is inserted. Lovable supplies its hosted social preview; the portable version may use its host’s default until a real public cover URL is chosen.

Set `canonicalUrl`, then run:

```sh
node scripts/generate-sitemap.mjs
```

This writes `public/sitemap.xml` and updates `public/robots.txt`. With no domain set it intentionally skips the sitemap rather than writing fake URLs. Run it again whenever the URL changes and before building for a new domain.

## Accessibility and verification

Includes focus states, skip-to-content, labelled required form fields, native modal focus trapping, Escape to close mobile navigation, semantic navigation and reduced-motion support. WebGL failure uses a typographic fallback and never prevents reading.

Verified on the running website: all six section links, expandable experience, project details, real contact composition, original résumé response, all image assets, mobile menu layering, no horizontal overflow at 360/390/768/1440/1920px, and no browser runtime errors. Both featured live websites returned HTTP 200. Automated tests cover approved project URLs, percussion hidden by default, education in progress, exact GitHub accounts, no invented domain, and encoded contact drafts. Real-device Safari/Android testing and direct email-provider delivery are not verified.

## Recreate the portable export (connected project only)

While the local app is running and its media is available:

```sh
node scripts/export-static.mjs /tmp/ranish-portfolio-source
```

This creates a clean portable source folder and materializes its binary assets. Install and build the exported folder independently. The downloaded ZIP is already this export, so this step is not needed there.
