# Aryan UI Prototype (frontend)

This is a small React + Vite prototype implementing the layout and interactions you requested:

- Top bar with buttons (transcript, summary, key-points, file-upload).
- Lower fixed-size panel (fixed width and height, horizontal word-wrap, vertical scroll when content overflows).
- Clicking file-upload pops the lower panel with a subtle z-axis animation and reveals a file input. Uploaded .txt files will show their contents.
- Clicking transcript/summary/key-points shows placeholder processed content in the lower panel. You will replace the placeholder logic with backend responses.
- When the lower panel has content, clicking it opens a modal-like expanded view with background blur and a close (✕) button.

How to run:

1. Install dependencies

```
cd frontend
npm install
```

2. Start dev server

```
npm run dev
```

Open http://localhost:5173

Notes:
- The summarizer/keypoints are simple placeholders — replace with your backend integration.
- Styling is intentionally modern/dark with accent color in `src/index.css`.
