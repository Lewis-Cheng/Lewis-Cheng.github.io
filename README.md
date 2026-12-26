# Lewis Cheng — Personal Academic & ML Portfolio

Personal portfolio website hosted at **[https://lewis-cheng.github.io](https://lewis-cheng.github.io)**, showcasing projects, education, experience, certifications, and technical skills in **Computer Vision, 3D Reconstruction, Generative AI, NLP/LLMs, and Quantitative Modeling**.

## Features
- **Modern Academic Aesthetic**: Editorial typography (`Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono`) with **Obsidian Academic Dark** (default) and **Archival Ivory Light** theme toggle.
- **Interactive 3D Point-Cloud Hero**: Lightweight HTML5 `<canvas>` 3D Fibonacci-sphere lattice inspired by 3D Reconstruction & Gaussian Splatting (with cursor parallax and `prefers-reduced-motion` support).
- **Interactive Project Explorer**: Category filter tabs, instant keyword search, cursor-tracked spotlight cards, and accessible **Technical Brief** modals with verified metrics and methodology summaries across 11 public repositories.
- **Data-Driven Architecture**: All content lives in [`data/portfolio-data.js`](data/portfolio-data.js) for quick edits without touching layout or styling code.
- **Zero Build Step**: Pure HTML, CSS, and vanilla JavaScript served cleanly via GitHub Pages (`.nojekyll`).

## Structure
```text
Lewis-Cheng.github.io/
├── .nojekyll                # Serve static files directly on GitHub Pages
├── index.html               # Semantic HTML5 layout & metadata
├── styles.css               # Theme tokens, layout, glassmorphism & animations
├── app.js                   # 3D canvas, filters, search, modal, copy & theme logic
├── data/
│   └── portfolio-data.js    # Centralized profile, projects, CV, certs & skills data
└── assets/
    └── favicon.svg          # Custom geometric monogram favicon
```

## Updating Content
Edit `data/portfolio-data.js` to add new projects, update publications/experience, or change contact links, then commit and push to `main`. GitHub Pages automatically redeploys `https://lewis-cheng.github.io`.

## Links
- **Website:** https://lewis-cheng.github.io
- **GitHub:** https://github.com/Lewis-Cheng
- **LinkedIn:** https://www.linkedin.com/in/lewis-chengccy
- **Work / Research Email:** dataworkch@gmail.com
- **Personal Email:** chengchoyu2003@gmail.com
