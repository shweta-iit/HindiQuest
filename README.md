# Hindi Quest

Hindi Quest is a lightweight, kid-friendly Hindi learning webpage for ages 4–7. It uses a treasure-map style homepage, playful lesson nodes, and browser-based text-to-speech for simple audio practice.

## Features

- Full-screen treasure map homepage with 7 clickable learning zones.
- Friendly parrot mascot named **Guru** with a welcome speech bubble.
- Lesson panel for vowels, consonants, numbers, colors, phrases, vegetables, and fruits.
- Browser speech synthesis buttons for per-word playback and full-lesson playback.
- No build step required: the app runs as static HTML, CSS, and JavaScript.

## Project Structure

```text
.
├── assets/
│   ├── guru-parrot.svg
│   └── treasure-map.svg
├── src/
│   ├── audio.js
│   ├── data.js
│   ├── main.js
│   └── styles.css
├── index.html
└── README.md
```

## Local Setup

Because this is a static site, you can run it with any simple file server.

### Option 1: Python

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173` in your browser.

### Option 2: Node.js

```bash
npx serve .
```

## Deployment

You can deploy the project to any static hosting provider.

### Netlify

- Create a new site from this repository.
- Set the publish directory to the repository root.
- No build command is required.

### Vercel

- Import the repository.
- Choose **Other** as the framework preset if prompted.
- Leave the build command empty.
- Set the output directory to `.` if needed.

### GitHub Pages

- Push the repository to GitHub.
- In **Settings → Pages**, deploy from the main branch root.
- Your `index.html` will be served directly.

## Notes

- The included `assets/treasure-map.svg` and `assets/guru-parrot.svg` are lightweight inline SVG illustrations, so you can replace them later with final artwork if desired.
- Audio playback depends on browser support for the Web Speech API (`speechSynthesis`).
