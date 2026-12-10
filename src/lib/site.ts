const PRODUCTION_URL = 'https://milagros-tongo.vercel.app';

// Public URL used for metadata (Open Graph), sitemap and robots.
// Override with NEXT_PUBLIC_SITE_URL if the domain changes.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_ENV === 'production'
    ? PRODUCTION_URL
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:9002');
