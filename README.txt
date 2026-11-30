AIR TOKEN — CLOUDFLARE PAGES PACKAGE

Deploy the contents of this folder to a Cloudflare Pages project with the custom domain airxlm.pages.dev.

Files:
- index.html, styles.css, app.js: website
- assets/logos/: original, aviation-themed token medallion SVG and PNG files (not official company logos)
- stellar.toml: root manifest copy
- .well-known/stellar.toml: SEP-1 discovery location
- _headers: CORS and text/plain headers for the manifest

ISSUER
GBDGYE4ANVQH445JLAEC3EHQW2CGU4XLVQ35XYUZ26LI7TMYLERQ5JTS

ASSET CODES
AIR, AIRCANADA, AIRLINES, ALASKA, ALLEGIANT, BOEING, CESSNA, DELTA, DHL, EMIRATES, ENVOY, FEDEX, FRONTIER, GULFSTREAM, JETBLUE, MARTIN, SOUTHWEST, SPIRIT, UNITED, UPS

IMPORTANT
All twenty codes are configured with the same issuer address exactly as requested. This package does not verify that the issuer has actually created every code on the Stellar ledger. A Stellar asset is identified by BOTH its code and issuer. If any code has not been issued by this account, its StellarTerm link will not resolve to a valid asset. The Trade links open the code/issuer against XLM; markets and liquidity are not guaranteed.

LOGOS
The included SVGs are original aviation-inspired token emblems and are not official corporate logos or claims of affiliation with the named airlines/manufacturers. Replace them with authorized official logo files if you have permission to use those marks.

MANIFEST
SEP-1 recommends publishing the file at https://airxlm.pages.dev/.well-known/stellar.toml and setting the issuer account home_domain to airxlm.pages.dev. The issuer's home_domain must be configured on-chain separately; deploying this website alone does not set it.
