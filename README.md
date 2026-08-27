# A Rakhi For My Sisters

A cinematic, personalized Raksha Bandhan experience built with React, Vite, Framer Motion, and Lucide React.

## Personalize it

- **Sister name and messages:** edit the single object in the `sisters` array near the top of `src/App.jsx`. Each entry supports English and Marathi fields: `quote` / `quoteMarathi`, `message` / `messageMarathi`, `memory` / `memoryMarathi`, and `special` / `specialMarathi`.
- **Sister photos:** replace the placeholder files in `public/images/sisters/` and update the `image` path in the array. JPG and PNG files work too.
- **Personal photo folders:** place photos in `public/images/sister/`, `public/images/me-and-sister/`, `public/images/siblings/`, `public/images/family/`, and optionally `public/images/memories/` or `public/images/rakhi/`. The gallery detects JPG, JPEG, PNG, WebP, AVIF, and GIF files automatically; filenames become captions. Empty optional folders are safe.
- **Page backgrounds:** add `bck1` through `bck7` with a supported image extension to `public/images/decorations/`. They map strictly to pages 1 through 7. The current uploaded files are also supported from `public/images/rakhi/`. Older files such as `1.1.jpg` are ignored as page backgrounds.
- **Memory photos:** replace `public/images/memories/memory-1.svg` through `memory-4.svg`, or update the image paths in the memory section of `src/App.jsx`.
- **Five songs:** `song1.mp3` through `song4.mp3` are currently in `public/music/`. Add one more file named `song5.mp3` to the same folder. The player intentionally supports exactly five tracks.
- **Colors:** edit the CSS variables at the top of `src/App.css` (`--wine`, `--maroon`, `--saffron`, `--gold`, `--cream`, and `--rose`).

The SVG files included in `public/images/` are local placeholders, so the first version works without external image URLs. Use local `.mp3` audio files for the five music slots. No external images are loaded by the app.

The player starts at `song1.mp3` on every page refresh, plays songs 1 through 5 in order, and then loops back to song 1. The app requests autoplay immediately, but browsers can block audible autoplay; in that case, the first click or key press starts the music.

## Run locally

```bash
npm install
npm run dev
```

## Build and deploy

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to any static host such as GitHub Pages, Netlify, Vercel, or Cloudflare Pages. Configure the host to serve `index.html` for the root route.
