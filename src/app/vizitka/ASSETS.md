# VIZITKA public assets — integration manifest

The owner-provided originals are integrated in the existing development branch. No private roulette thoughts, audio files, or OAuth credentials are included.

- `kostel.webp`: exact new supplied photo; first layer uses it without the former Werner Ullmann overlay. The three other fixed first-layer images remain unchanged.
- `portret_2023.jpg`: exact source. The four labelled AI age simulations (1990, 2005, 2035, 2050) are derived from this portrait; no simulation is presented as an authentic historical photograph. The five `portrait-display-*.webp` derivatives are aligned and alpha-masked for the dark reference background (only connected neutral backdrop pixels removed, no facial retouching); the original JPEG and generated source variants are retained unchanged. The timeline crossfades between adjacent years.
- Three milestone backgrounds and the roulette/jukebox panels: exact rectangular artwork crops of the approved second-layer reference, lossless WebP, no regenerated artwork.
- `mcr.jpg`: EXIF-oriented and compressed to 1800px long edge; original photograph unchanged outside this display derivative.
- Six jukebox covers: original supplied imagery only; four square covers cropped from the phone screenshots, two already standalone images; optimized WebP, YouTube links only.
- All six PDF documents are unmodified. The 7,435,647-byte bodybuilding PDF is stored as four exact binary parts in `document-parts/` due to the connector request-size limit. The scoped prebuild/predev script reconstructs and checks the full original SHA-256: `961cfa070edff7eeb4e52cc66908de89d5a914b81ca904af21d163c2091ce362`. The output is served directly from `public/vizitka-assets/` with the original filename.
- `kulturistika-panel.webp` is the exact supplied crop.
- `tests/vizitka-assets.test.mjs` verifies every integrated asset and the fixed first-layer images against expected Git blob hashes. Future flagship concept: authentic blue ChatGPT prompt bubbles drifting across the background; no implementation yet.

No automatic changes to production, existing main portfolio navigation, or the private Blob store are included.
