// Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in your hosting
// env (e.g. https://atiqrehman.dev). On Vercel the production domain is
// picked up automatically as a fallback.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://atiqurrehman.vercel.app')
).replace(/\/$/, '');
