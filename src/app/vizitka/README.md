# VIZITKA configuration

- QR destination: `VIZITKA_QR_URL` (optional build-time environment variable); default `https://drobek-portfolio.vercel.app/vizitka`. Set it in Vercel for the appropriate environment and redeploy to change the QR. Preview always encodes the configured production destination, not its own hostname.
- The QR is generated locally by the vendored, MIT-licensed Project Nayuki QR Code generator; no network calls or analytics. The full-size QR has a four-module quiet zone.
- `VizitkaLanguageProvider` is scoped to the shared Vizitka layout. It currently changes only the motto, as before; other approved Czech content is unchanged. Future translations should consume this provider.
- Lucide Handshake and Briefcase Business SVG geometry is copied from Lucide (ISC, see vendor/LUCIDE-LICENSE.txt); no dependency changes.
