# Study Atelier — Anime Edition

Original-media recovery build for Grade 8 History & Geography, Semester I.

## Required one-time upload

Upload the file `study-atelier-v5-original.zip` to the repository root on the `main` branch.

The Vercel build configuration in `vercel.json` extracts that archive into the static output directory. The site entry point is `/index.html`; original JPEG images and the original H.264 video streams are served from `/assets/anime/`.

## Vercel settings

- Framework preset: Other
- Root directory: repository root
- The repository `vercel.json` controls the build command and output directory.
- Pushes to `main` trigger the linked Vercel production deployment.

The archive contains the full site, assets, video posters, and media manifest. Keep the archive filename exactly as shown above.
