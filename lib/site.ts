// Public URL used by metadata, OG image, sitemap and robots.
// Vercel sets VERCEL_PROJECT_PRODUCTION_URL; set NEXT_PUBLIC_SITE_URL for a custom domain.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const SITE_TITLE = "Ariel Pincay | Full-Stack & ML Developer";
export const SITE_DESCRIPTION =
  "Computer Engineering student at Yachay Tech building ML pipelines, GPU-accelerated research code and full-stack web apps.";
