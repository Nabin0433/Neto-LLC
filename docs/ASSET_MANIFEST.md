# Asset manifest and provenance

Verified 4 December 2026. All runtime assets are local; no image hotlinks or runtime calls to the venture websites are required.

## Original procedural assets

| Asset | Source / use |
| --- | --- |
| `public/images/universe/universe.svg` | Original deterministic vector art, four shaded spheres, three elliptical orbits and seeded stars. SSR/static/no-WebGL/reduced-motion/mobile fallback. |
| `public/images/capabilities/*.svg` | Six original vector compositions: engineering cubes, neural connections, growth waves, aperture, phone and connected nodes. |
| `src/components/universe/UniverseScene.tsx` | Original procedural shader materials, metallic blue grid, flowing violet ribbons, emerald network, luminous central sphere, stars and elliptical geometry. No texture/model licenses needed. |
| Purpose convergence / horizon | Original inline SVG streams and CSS planetary horizon. |
| `src/app/icon.svg` | Original orbital browser icon, not an official corporate mark. |
| `src/app/opengraph-image.tsx` | Original generated social preview. |

`node scripts/generate-art.mjs` reproduces the SVG files. SVG is retained for resolution independence and small transfer size instead of unnecessary raster renders. Hero/planet WebP files in the PDF manifest are replaced by live procedural visuals plus SVG fallback, not missing placeholders.

## Official source assets

Source site: https://netogroup.ai/ (public company-owned product website).

| Local file | Exact source |
| --- | --- |
| `images/brand/group-logo.svg` | https://netogroup.ai/wp-content/uploads/2025/05/Neto-Group-White-Logo.svg |
| `images/products/app-home.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Neto-Group-Mobile-App-Home-View-516x1024.webp |
| `images/products/app-study.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Study-Abroad-Showcase-1024x896.webp |
| `images/products/app-travel.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Tour-Travels-Showcase-1024x655.webp |
| `images/products/app-rewards.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Earnings-and-Rewards-Showcase-1024x896.webp |
| `images/products/app-profile.webp` | https://netogroup.ai/wp-content/uploads/2025/05/Profile-Showcase-Neto-Group-1024x896.webp |
| `images/brand/tech-logo.png` | https://netotech.net/assets/neto-logo-CD_A8yaz.png |

The product images include device frames and sample interface values from the official source. Those values are not presented as corporate performance metrics. These are official marketing screenshots, not a verification of every authenticated app workflow. Confirm they reflect the release you want to market. The downloaded venture logos are preserved for reference; they are not presented as the parent company's identity.

Brand assets and screenshots retain their owners' rights. The user's company-site implementation request provides the context for using their own public materials; final brand/media signoff remains a launch requirement. Lucide icons use the package's ISC license. Font distributions include their open font licenses through Next/Google Fonts. Dependency license metadata remains in `node_modules` and the lockfile.

## Verified content / link sources

- https://netotech.net/: technology services and venture identity.
- https://netodigital.co/: marketing, search, paid media, video, podcasts and branding capabilities. Metrics and testimonials were not imported.
- https://netogroup.ai/: education, test preparation, travel, hotels, visas, profiles and referrals/rewards; official product imagery.
- https://play.google.com/store/apps/details?id=com.netogroupnp.app: live listing titled **Neto**, developer URL `https://netogroup.ai`, description covering study abroad, visas, travel, tests and opportunities. Linked on the official platform site and independently fetched from Google Play.

## Still required / intentionally hidden

- Approved **Neto LLC parent logo**. The current `neto.` typographic wordmark is a proposed treatment, not an official logo.
- Official digital venture logo file if visual co-branding is requested; vector tech/app variants if needed. No reconstructed official logos.
- Dedicated current app screenshots for test preparation, flights, hotels and visa screens; no fabricated screens substituted. The official travel composite and descriptive service text cover these service groups meanwhile.
- Verified App Store URL. Source website's App Store buttons point to `#`; hidden.
- Approved projects, client/media permissions, technologies, challenge/approach and substantiated results. Portfolio section hidden until populated.
- Executive portraits, biographies, names, role verification and approved LinkedIn URLs. Leadership hidden.
- Parent company registration/address, contact mailbox/phone, social profiles, approved privacy and terms. No invented legal content, generic social homepage links or unverified parent contact details.
