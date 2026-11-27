# Priyanka Tawale — Developer Portfolio

A responsive, dark-first personal portfolio built with React, TypeScript, Redux Toolkit, Vite, Tailwind CSS v4 and Motion. The content is driven by editable data in `src/data/portfolio.ts`.

## What's included

- Premium dark navy / violet visual design, plus a light-mode toggle.
- Responsive navigation and mobile layout.
- Professional profile photo and downloadable resume PDF.
- Experience timeline, selected project case studies, skills, education and contact sections.
- Academic qualifications shown as text only. **No M.Tech / B.E. certificate scans are included or displayed.**
- Certification cards are placeholders for you to edit later; no certificate scans are included.
- Redux Toolkit theme state, Zod contact-form validation and accessible reduced-motion handling.
- SEO metadata, favicon, `robots.txt`, sitemap and deployment configuration.

## Requirements

- Node.js 20.19+ or 22.12+ (recommended: current Node.js LTS)
- npm 10+

## Run locally

1. Extract the ZIP.
2. Open the extracted `priyanka-portfolio` folder in VS Code.
3. Open a terminal in that folder.
4. Install dependencies and start the development server:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Validate and build

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

The production site is generated in `dist/`. `npm install` creates `package-lock.json` for your local dependency resolution; commit that generated lockfile to GitHub so future installs can use `npm ci` reproducibly.

## Personalise the content

Edit `src/data/portfolio.ts`:

- `profile`: name, title, email, phone, LinkedIn, GitHub and resume path.
- `experiences`: company history and responsibilities.
- `projects`: public-safe project case studies. Add real public links only when you have them.
- `skills`: skill groups.
- `education`: academic details (currently text only).
- `certifications`: replace the placeholder cards with certification names, issuer, date and optional verification URL.

Replace the profile photo at `public/assets/priyanka-tawale.jpg` if you want to use another image. Replace the resume at `public/assets/priyanka-tawale-resume.pdf` when you update your CV, keeping the same filename or updating `profile.resume`.

The GitHub profile URL is intentionally blank until you provide the correct public URL. Project links are not fabricated. Add only repositories or live demos that are safe to share.

## Contact form behaviour

The contact form validates the name, email and message, then opens the visitor's default email application with a pre-filled email to `priyanka.tawale025@gmail.com`. It does not send or store messages on a server. For an actual in-page submission flow, connect a trusted form backend (for example, Formspree) and add its public endpoint to the app; do not put private API keys in frontend code.

## Deploy free with Vercel (recommended)

1. Create or sign in to a GitHub account.
2. Create a new repository, for example `priyanka-tawale-portfolio`.
3. Upload the extracted project contents to the repository (the `package.json` must be at the repository root), or use Git:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/priyanka-tawale-portfolio.git
git push -u origin main
```

4. Sign in to Vercel at https://vercel.com/ and choose **Add New → Project**.
5. Import the GitHub repository and authorise access if requested.
6. Vercel should detect Vite. Confirm these settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install` (or `npm ci` after you commit `package-lock.json`)
7. Select **Deploy**. Vercel will provide a public `*.vercel.app` URL.
8. Every push to the connected production branch (normally `main`) triggers a new deployment automatically. Pull requests can receive preview deployments.

Official guide: https://vercel.com/docs/deployments/git

## Other free static-hosting options

### Netlify

- Import the GitHub repository at https://app.netlify.com/.
- Build command: `npm run build`
- Publish directory: `dist`
- Deploy; connect the repository for automatic deployments on future pushes.

### Cloudflare Pages

- Create a Pages project and connect the GitHub repository at https://dash.cloudflare.com/.
- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`
- Deploy and use the generated `*.pages.dev` address.

Free-plan limits and features can change; review each provider's current plan before relying on it for a business-critical site.

## Before publishing — review this checklist

- [ ] Confirm phone number, email and LinkedIn URL are correct and intended for public display.
- [ ] Add your public GitHub profile URL (or remove that link if you do not want to publish it).
- [ ] Review each employment date, title, metric and responsibility against your records.
- [ ] Review the M.Tech / B.E. / Diploma details and decide whether to show all three.
- [ ] Replace or remove certification placeholders; do not upload degree scans.
- [ ] Confirm project descriptions contain no confidential employer information, internal screenshots, proprietary source code or customer data.
- [ ] Replace the resume PDF whenever you publish an updated CV.
- [ ] Test the deployed site on mobile and desktop.

## Notes

- The LinkedIn URL is linked as provided, but LinkedIn may restrict automated access to profile content. The portfolio's factual work history is based on the supplied resume, not inferred LinkedIn data.
- The portfolio is a frontend-only static site. No database, authentication or private server credentials are required.
