# Portfolio Security Review

## Executive summary

A focused review found **no confirmed exploitable vulnerability** in the reviewed static portfolio. I applied additional defense-in-depth hardening, including a strict script policy, Vercel security headers, safer DOM construction, and safer external-link attributes.

This report is limited to the repository and a local browser test. It does not certify the deployed Vercel response, provide a third-party security-header grade, or prove that the site is free of all vulnerabilities.

## Findings

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| — | — | — | — | No confirmed exploitable vulnerability identified in the reviewed source. DOM rendering and edge security headers were hardened as defense in depth. | — |

## Changes made

- **CSP and HTTP headers:** `vercel.json` now configures a restrictive CSP (`script-src 'self'`, no inline scripts or event handlers, no objects or frames, self-only network/resource sources, and `upgrade-insecure-requests`), plus `X-Frame-Options: DENY`, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy`.
- **CSP style compatibility:** `style-src-attr 'unsafe-inline'` remains enabled because the existing scroll indicator and pointer-driven parallax update styles dynamically. Inline script execution remains disallowed. If those effects are later moved to a different implementation, remove this style exception.
- **DOM safety:** project and certificate dialogs now construct nodes with DOM APIs and `textContent` instead of interpolating content into `innerHTML`.
- **External links:** links opened in a new tab use `noopener noreferrer`; the PDF dialog link does too.
- **404 page:** moved inline layout styles into the existing stylesheet, so the page works with a restrictive stylesheet policy.
- **Storage and dependencies:** browser storage is used only for the non-sensitive light/dark theme preference. The project has no package manifest, lockfile, imported third-party JavaScript, or install-time dependency tree.
- **Public files:** the resume and certificates are intentionally served as public portfolio downloads. Confirm their contents and document metadata are appropriate for public access before deployment.

## Verification performed

- `node --check app.js` and `node --check site-config.js` — passed.
- Parsed `vercel.json` and `sitemap.xml` — passed.
- Checked configured security-header presence and key CSP directives — passed.
- Scanned text source/documentation for common credential patterns (AWS access keys, GitHub tokens, private-key markers, and common API-key prefixes) — no matches. This is a limited pattern scan, not a guarantee against all secret formats.
- Checked for dependency manifests/lockfiles and unexpected hidden files — none found beyond Git metadata.
- Verified the resume and all 13 certificate PDFs have PDF file signatures.
- Ran a local browser smoke test with the Vercel-configured headers applied by a local test server: page returned HTTP 200, no browser console errors, project and certificate dialogs opened, and the 390px mobile viewport had no horizontal overflow.
- Rechecked external `target="_blank"` anchors for `noopener` and `noreferrer`.

No dependency scanner or full SAST engine was available in the local environment. A package-manager audit was not applicable because the project has no dependencies or package lockfile.

## Deployment and residual risks

1. Deploy to Vercel and verify the actual HTTPS response headers on `/`, `/404.html`, static assets, and downloadable PDFs. The local test validates the configured values, not Vercel's production edge behavior.
2. Verify HTTP requests redirect to HTTPS on the production and chosen canonical domains. Vercel normally handles HTTPS for configured domains; no domain-specific redirect was added because the final domain is not configured in this repository.
3. Use a public header scanner after deployment if an external grade is needed. No A+ rating is claimed here.
4. HSTS is configured for the host only (without `includeSubDomains` or preload) because the final production domain and its subdomains are not known.
5. Reassess the allowed inline style attributes if future code accepts untrusted content or adds third-party scripts/styles.
6. PDFs and images are public static files; the site has no authentication or access-control boundary for them.
7. Re-run secret scanning on the full Git history and review document metadata before making the repository or deployment public.
