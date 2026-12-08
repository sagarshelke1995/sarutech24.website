# Sagar A. Shelke — Portfolio

A responsive Next.js portfolio with light/dark themes, selected work, freelance services, a downloadable resume, and privacy and terms pages.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel; it detects Next.js automatically.
3. Add `NEXT_PUBLIC_SITE_URL` with your final HTTPS domain (for example, `https://sagarshelke.dev`).
4. Deploy, then add your custom domain in Vercel Project Settings → Domains and apply the DNS records shown there at your domain registrar.

The `metadataBase` uses `NEXT_PUBLIC_SITE_URL` for social preview URLs. Update the LinkedIn URL in `components/site.tsx`, and add your Instagram, Facebook and Naukri profiles when ready. Replace the domain in this guide with your chosen domain.

## Personalize before publishing

- Confirm the employment dates, project permissions, achievements, and legal copy.
- Add your actual LinkedIn, Instagram, Facebook and Naukri profile links.
- Set the final domain in `NEXT_PUBLIC_SITE_URL`.
- The privacy and terms pages are starter copy and should reflect your actual hosting and services.
