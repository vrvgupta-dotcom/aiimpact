# The AI and India Trilogy

A premium editorial website for **The AI and India Trilogy** by Vikas Gupta — a three-book series examining how artificial intelligence will reshape India's economy, democracy, and social contract.

Live site: https://vrvgupta-dotcom.github.io/aiimpact/

## Structure

Plain, static HTML/CSS/JS — no build step, no framework.

```
index.html          Homepage
book-one.html        AI and the Indian Economy
book-two.html        AI and Indian Democracy
book-three.html       AI and the Indian Social Contract
css/styles.css       Shared stylesheet (palette, type, components)
js/main.js           Nav toggle + India-map tab interaction
assets/              Book cover art
```

## Design source

This site was implemented from a design exported by Claude Design. The original prototype bundle — the design brief, chat transcript, and `.dc.html` prototypes — is kept for reference in [`design-handoff/`](design-handoff/HANDOFF.md).

## Local preview

No build step required — serve the directory with any static file server, e.g.:

```
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
