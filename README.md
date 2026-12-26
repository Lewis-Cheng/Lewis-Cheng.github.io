# Lewis Cheng — Personal Academic & ML Portfolio

Personal portfolio website hosted at **[https://lewis-cheng.github.io](https://lewis-cheng.github.io)**, combining:
- **QuestUI Design System** — Espresso (`#1A0F0A`), mahogany (`#2C1A10` / `#3D2517`), enchanted gold (`#CA8A04`), crimson (`#991B1B`), royal purple (`#581C87`), parchment (`#F5E6D3`), and the dual-serif + mono stack (`Cinzel`, `Spectral`, `Fira Code`).
- **GelData Architecture** — Top announcement strip, centered monumental hero, alternating zig-zag flagship project spine with tabbed code/metric panels, radial hub-and-spoke 5-layer stack diagram, interactive benchmark bar chart, and 4-column footer.
- **Motion for Vanilla JS** — Scroll-linked progress beams (`scroll`), dignified in-view reveals (`inView`), animated stat counters, bar transitions, and modal choreography via `https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm`.
- **Content Hierarchy** — **Selected Projects** positioned first right beneath the Hero, and **Education & Working Experience** placed at the bottom above Contact.

## Structure
```text
Lewis-Cheng.github.io/
├── .nojekyll                # Static serving on GitHub Pages
├── index.html               # Semantic HTML5 layout
├── styles.css               # QuestUI tokens, GelData layout & responsive styles
├── app.js                   # ES module with Motion JS, tabs, filters, hub & modal
├── data/
│   └── portfolio-data.js    # Centralized profile, 11 projects, stack, certs & CV
└── assets/
    └── favicon.svg          # QuestUI gold & royal purple LC monogram favicon
```

## Updating Content
Edit `data/portfolio-data.js` and push to `main`. GitHub Pages automatically redeploys `https://lewis-cheng.github.io`.
