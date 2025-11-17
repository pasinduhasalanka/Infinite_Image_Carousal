# Infinite Image Carousel (React + Vite)

A lightweight React image carousel with autoplay and prev/next controls. Images are pulled from Unsplash and can be resized/compressed via URL params for faster loads.

## Features
- Autoplay (default 3s)
- Prev/Next navigation
- Lazy loading + async decoding
- Alt text for accessibility
- Simple, minimal CSS
- Easy to swap image data (src/data.js)

## Tech Stack
- React (Vite)
- JavaScript, CSS

## Getting Started
Prerequisites: Node.js 18+ and npm.

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Usage
- Edit images in `src/data.js`:
  - Each item: `{ id, url, alt }`
  - Use Unsplash params to optimize: `?auto=format&fit=crop&w=1200&q=60`
- Main carousel logic: `src/App.jsx`
  - Autoplay interval set via `setTimeout(..., 3000)` in `useEffect`
  - Buttons: “Prev” and “Next”
- Styles: `src/App.css`

## Performance Tips
- Keep Unsplash URLs compressed and sized:
  - Example: `...photo-xxxx?auto=format&fit=crop&w=1200&q=60`
- For best performance, render only the active image and preload neighbors.
- Set explicit `width`/`height` on `<img>` to reduce layout shifts.

## Accessibility
- Provide meaningful `alt` text in `src/data.js`.
- Buttons are keyboard-focusable by default.

## Project Structure
```
Image_Caurosal/
├─ src/
│  ├─ App.jsx
│  ├─ App.css
│  └─ data.js
├─ index.html
├─ package.json
└─ README.md
```

## Deployment
Any static host works (Vercel, Netlify, GitHub Pages). Build with `npm run build` and deploy the `dist` folder.

## Acknowledgements
- Photos via Unsplash
