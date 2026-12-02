# Birthday Surprise Website

A cinematic, interactive birthday experience built with React, Vite, Tailwind, Framer Motion, GSAP and Three.js.

## Run
```bash
npm install
npm run dev        # development
npm run build      # production build -> dist/
npm run preview    # preview the build
```

## Personalise (no code changes outside these places)
Everything lives in **`src/data/birthdayData.js`**.

| What | How |
|---|---|
| Name | Set `name: 'Their Name'` (empty = no name shown) |
| Photos | Copy images into `public/assets/photos/`, then list them in `gallery.photos` (`src`, `caption`, `memory`). Add or remove entries freely. Missing files show a placeholder naming the file to add. Square-ish JPGs of ~1200px work best. |
| Music | Put an MP3 at `public/assets/music/birthday-song.mp3` (or change `music.src`). Autoplay is blocked by browsers, so it starts after the first tap/click. If the file is missing, the music button shows a small dot and nothing breaks. |
| Letter | Edit `letter.body` (blank line = new paragraph), `greeting`, `signature` |
| Gift message | `gift.messages` |
| Final text, intro text, headings | `final`, `intro`, `reveal`, `gallery` |
| Animation intensity | `animation.particleCount`, `confettiCount`, `letterSpeed` |

`public/assets/textures/` is reserved for optional textures you may want to add.

## Notes
- Fonts (Playfair Display, DM Sans, Sacramento, Caveat) load from Google Fonts; offline they fall back to serif/sans.
- Honours `prefers-reduced-motion`; particle counts drop on small/low-power devices.
- Deploy `dist/` to any static host (Netlify, Vercel, GitHub Pages).

## Assets you still need to add
The project ships **without** real photos or music. Missing files are clearly flagged, never faked:
- Photo tiles show a dashed **PLACEHOLDER** badge naming the exact file to add.
- The music button shows a pink dot; tapping it explains which file is missing.
- During `npm run dev` (or any page opened with `?setup` in the URL) a small "assets missing" chip lists every missing file. It is hidden in normal production use.

Needed: `public/assets/photos/photo1.jpg` ... `photo6.jpg` (or edit `gallery.photos`) and `public/assets/music/birthday-song.mp3`.

## Navigation
A slim dot rail on the right jumps between sections (labels on hover), and each section ends with a "Keep scrolling" cue. Labels live in `birthdayData.nav`.
