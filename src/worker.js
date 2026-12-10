/**
 * jeffeats.jeffventures.org — Cloudflare Worker
 *
 * Serves the JeffEats food recommendation portal (static files from
 * ./public via the ASSETS binding). The page is a hard-coded list of
 * Jeff's Yelp / Google Maps food picks (223 at launch, Dec 8, 2026),
 * with filters by location, cuisine, and rating, plus a display-only
 * section for his extra takes. No API, no keys, no live data fetches.
 *
 * To update the picks: edit public/index.html, commit, push to main.
 * Workers Builds auto-deploys from the repo.
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return new Response(JSON.stringify({ ok: true, time: new Date().toISOString() }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Everything else: static files from ./public (index.html).
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Static assets binding (ASSETS) is not configured.', { status: 500 });
  },
};
