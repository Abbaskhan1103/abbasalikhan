import type { APIRoute } from 'astro';
import { site } from '../site.config';

/**
 * The web app manifest, built from the config so the name and colours never
 * drift from the rest of the site. It is what Android uses for the home-screen
 * icon and label; the icon files themselves live in public/.
 */
export const GET: APIRoute = () => {
  const manifest = {
    name: site.identity.name,
    short_name: site.identity.shortName,
    start_url: '/',
    display: 'browser',
    theme_color: site.theme.themeColor,
    background_color: site.theme.background,
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  };

  return new Response(JSON.stringify(manifest), {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
};
