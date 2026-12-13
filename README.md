# Sarthak Sadashiv Surshetwar — Portfolio
Open index.html or run `python3 -m http.server 8000` in this folder. Deploy the folder as a static site. No dependencies or paid components.
Original implementation inspired by the editorial grid, typography, cursor interactions and case-study patterns described in the five Framer listings. No Framer template code copied. Project artwork is conceptual, not actual screenshots. Review certificate PDFs and resume before publishing. Set canonical URL, sitemap and Search Console after deployment.

## Deployment SEO configuration

Before production deployment, set `productionOrigin` in `site-config.js` to the exact HTTPS origin, for example `https://portfolio.example.com`.

Then update:

- `sitemap.xml`: replace the commented placeholder with the portfolio URL.
- `robots.txt`: add `Sitemap: https://YOUR-PRODUCTION-DOMAIN/sitemap.xml`.
- Add the verified property to Google Search Console and Bing Webmaster Tools.
- Configure the custom domain in Vercel and the Vercel DNS or DNS provider.
- Set canonical/www redirects in Vercel or DNS after deciding whether `www` or the apex is canonical.

Do not set preview deployment hosts as canonical URLs. The site configuration automatically adds `noindex, nofollow` to `*.vercel.app` hosts only after `productionOrigin` is configured and the preview host differs from the production origin.
