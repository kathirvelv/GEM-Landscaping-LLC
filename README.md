# GEM Landscaping LLC — Authority Website

Multi-page React.js website built for **GEM Landscaping LLC** (Holly Springs, Fuquay-Varina, and Apex, NC), featuring engineering-grade Piedmont clay drainage diagnostics, architectural hardscaping showcase, interactive portfolio matrix, custom SVG brand identity, and on-site 3D design consultation booking.

## Pages & Routes

- `/` — **Home**: Hero section, Piedmont Clay Problem & Solution, Core Services Grid, and Subdivision Spotlight (12 Oaks, Sunset Ridge, Woodcreek).
- `/hardscaping` — **Hardscaping & Patios**: Signature Installations (Belgard/Techo-Bloc paver patios, engineered retaining walls, custom fire pits & seating walls) and the 5-Step Craftsmanship Process.
- `/drainage` — **Drainage Solutions & Piedmont Soil Diagnostic**: Interactive Piedmont Clay Symptom Checker and Engineered Solutions (Schedule-40 French drains, smooth-wall downspout burial, laser-graded swales).
- `/gallery` — **Project Gallery & 3D Consultation**: Filterable Neighborhood Case Studies, 12 Oaks Homeowner Testimonial Spotlight, and On-Site 3D Design Consultation Booking Form.

## Local Development

```bash
npm install
npm run dev
```

Run lint and production build verification:

```bash
npm run lint
npm run build
```

## GitHub Push

If you have not yet linked a GitHub remote repository, create an empty repository on GitHub and run:

```bash
git remote add origin https://github.com/<your-username>/gem-landscaping-llc.git
git push -u origin main
```

## Vercel Deployment

This repository includes `vercel.json` with SPA route rewrites so direct visits or browser refreshes on `/hardscaping`, `/drainage`, and `/gallery` resolve cleanly to `index.html`.

1. **Via Vercel Dashboard (Recommended with GitHub)**: Import the GitHub repository in Vercel; Vite is auto-detected (`Build Command: npm run build`, `Output Directory: dist`).
2. **Via Vercel CLI**:
   ```bash
   npx vercel --prod
   ```
