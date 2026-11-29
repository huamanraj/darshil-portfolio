# Darshil Sunda site (static)

Plain HTML, CSS and one small JS module. No build step. Deploy the folder to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

## Before deploying
1. Pick the final domain, then run: `./set-domain.sh https://your-domain.example`
   This fills the canonical URL, Open Graph URLs, JSON-LD ids and the sitemap and robots lines. Until it runs, those hold the placeholder `__SITE_URL__`. Do not deploy with the placeholder.
2. Serve over HTTPS and have the host return 200 for `/`, `/robots.txt` and `/sitemap.xml`.
3. Add and verify the domain in Google Search Console and Bing Webmaster Tools, then submit `sitemap.xml`. Indexing and AI citation depend on those engines and are not something this package can guarantee.

## Open items (not in the supplied PDF)
- No email or phone was supplied. The contact button points to the verified Instagram profile @sab_mohhmaya. Replace it with an email link if wanted.
- Links added after checking them live: Instagram @sab_mohhmaya, YouTube @DarshilSunda.mentalhealth, MAD talks on Spotify. The "Darshil Sunda" Instagram screenshot has no visible handle, so it is not linked. Anoura and the Izhaar short film have no link.
- Add real profile links to `sameAs` in the JSON-LD in `index.html` if more public profiles exist.

## Notes
- Content is fully in the HTML. `main.js` only adds reveal and count-up motion, and is skipped for reduced-motion users and when JS is off.
- Robots allows all crawlers, including AI search and training bots. Change `robots.txt` if the owner wants a different training policy.
- Page title and description are new wording from the PDF text. Review before launch.
