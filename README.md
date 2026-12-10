# JeffEats — jeffeats.jeffventures.org

Jeff's food recommendation portal: his Yelp (Elite, 150 reviews) and
Google Maps (Local Guide Level 8) food picks in one place — 223 picks at
launch (Dec 8, 2026), with filters by location, cuisine, and rating, plus
a display-only section for his extra takes. Links out to the original
Yelp / Google Maps reviews. No add-review form; the list is hard-coded
in `public/index.html`.

Hosted entirely on the **Cloudflare Workers free tier** — no server, no
keys, no paid services. The Worker just serves the static page.

## How it works

```
Browser ──► Worker (jeffeats.jeffventures.org) ──► ./public/index.html
```

## Updating the picks

1. Edit `public/index.html` (add a pick to the data, keep the filters in
   sync).
2. Commit and push to `main` on GitHub (`sogajeffrey/jeffventures-food`).
3. Cloudflare Workers Builds auto-deploys from the repo — the live site
   updates a few minutes after the push. Verify with
   `curl https://jeffeats.jeffventures.org`.

Note: the hero image (`public/assets/food-hero.webp`) is inlined as a
base64 data URI in `public/index.html` instead of being served as a
separate file, because the GitHub connector used for pushes cannot carry
binary files. The local `assets/food-hero.webp` is kept as the canonical
copy — if the file is ever added to the repo directly (e.g. via the
GitHub web upload), revert the `<img>` src to `assets/food-hero.webp`.
The shared network nav bar is loaded from `https://jeffventures.org/nav.js`
in the page head.

Custom domain: `jeffeats.jeffventures.org` (attached in the Cloudflare
dashboard: Workers & Pages → jeffventures-food → Settings → Domains).
