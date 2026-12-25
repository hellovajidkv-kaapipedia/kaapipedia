# KAAPIPEDIA V2 — Compact GitHub + Vercel package

The same website as the full V2, but with far fewer source files. All 60 blog topics in English and Malayalam, 60 original licensed photographs, photo thumbnails, existing interactive design, credit pages, SEO metadata and 124 sitemap URLs are kept.

## Upload and deploy

1. Extract this ZIP **once**.
2. Open the extracted folder and upload its contents (including the `src`, `content` and `editorial` folders) to your GitHub repository root. Do not extract `blog-photos.json.gz`; the build script handles this. Do not upload the ZIP itself.
3. Import the GitHub repository into Vercel. Set Framework Preset to **Other** if prompted. The included `vercel.json` specifies build command `npm run build` and output directory `dist` automatically. No external npm dependencies are required. Use the repository root as Root Directory.
4. Click Deploy. Vercel automatically generates all the original static pages and image files.

## Final public domain and SEO

The build uses the project production hostname exposed by Vercel when available. For a verified custom domain, set the **SITE_URL** environment variable in Vercel to the exact HTTPS origin (for example `https://your-actual-domain.example`) before deploying or redeploying. This updates the canonical URLs, alternate language links, structured data, social metadata, sitemap and robots URLs. When no domain is supplied or detected, the previous review site's origin remains the fallback. Submit the deployed `/sitemap.xml` in Google Search Console after the final public domain is verified.

## Editing and local preview

- `src/`: editable homepages, blog index pages, CSS, JavaScript, favicon, artwork, fonts, and other base site files.
- `content/blog-pages-en.json` and `content/blog-pages-ml.json`: the 60 pre-rendered HTML article pages in each language. The build writes each one to its original search-friendly route.
- `content/blog-photos.json.gz`: bundled blog originals, thumbnails, and per-photo credit metadata. This single file must be kept intact.
- `editorial/`: bilingual article research and keyword mapping for future editing. Editing this reference JSON alone does not regenerate rendered HTML; edit the relevant entries in the two blog page files as well.
- `build.mjs` and `vercel.json`: the automatic build. There is no database or ecommerce backend.

To preview locally, install Node.js (18+), run `npm run build`, then serve `dist` using any static web server, for example `python3 -m http.server 8000 --directory dist`. Do not commit the generated `dist` directory; it is rebuilt on Vercel.

The private preview and existing branding remain unchanged. Photography is editorial and licensed, not presented as the actual Kaapipedia cafe. All photographer and license credits are preserved.
