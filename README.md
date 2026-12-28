# Portfolio | Kasumba Elijah

A crisp, modern developer portfolio website engineered in a **Developer Editorial** aesthetic with zero external JavaScript frameworks, custom bento grids, and accessible light/dark theming.

**Live Website:** [https://elijah.macz.tech](https://elijah.macz.tech)

---

## Overview

This repository hosts the personal portfolio of **Kasumba Elijah**, a Software Engineer & Automation Specialist based in Kampala, Uganda. The site showcases full-stack analytics platforms, API automation pipelines, cross-platform mobile software, and enterprise systems engineering.

Built completely dependency-free using semantic HTML5, modern CSS custom properties, and vanilla ES6+ JavaScript for near-instant load times and effortless maintenance.

---

## Highlights & Design System

* **Crisp Developer Editorial Typography**: Pairs **Plus Jakarta Sans** for tight display hierarchy with **JetBrains Mono** for index labels, dates, badges, and technical tags.
* **Warm Alabaster & Deep Obsidian Themes**: Persistent theme switcher (`localStorage`) with automatic OS fallback (`prefers-color-scheme`) and an inline anti-FOUC head script to prevent flash on load.
* **Floating Frosted-Glass Navigation**: Centered pill navigation with scroll elevation, active section scroll-spy, and an animated hamburger-to-X mobile menu drawer.
* **About & Skills Bento Grids**: Eliminates redundant lists with a structured bento layout framing bio narrative, graduation portrait, career focus tiles, and a scannable technical stack matrix.
* **Asymmetric Featured + Grid Projects**: Highlights flagship web & automation captures inside browser-framed stages — including an inline 1080p **Koko Digital Studio Insights** product demo reel with a Video/Dashboard toggle and full-screen Theater Mode lightbox — alongside a balanced 2×2 frosted app-icon showcase for mobile & systems apps, paired with race-free category filtering.
* **Separated Career & Education**: Distinct editorial timeline for work experience (Koko Digital Studio, Softcodes Limited, MacZ) followed by dedicated Education & Certifications cards (KIU Second Class Upper 3.8 CGPA, Coursera/Google UX Design Certificate, Google Africa Developer Training Program).
* **High-Contrast Contact CTA**: Direct email link, one-click Copy Email with instant feedback, and inline SVG links for WhatsApp, GitHub, LinkedIn, and Resume PDF.
* **Reduced-Motion Safe Scroll Reveals**: Subtle `IntersectionObserver` entrance transitions that respect `prefers-reduced-motion` and progressive enhancement.

---

## Project Structure

```bash
/
├── index.html              # Semantic single-page layout & inline SVG icons
├── CNAME                   # Custom domain routing (elijah.macz.tech)
├── assets
│   ├── css
│   │   └── style.css       # Crisp Developer Editorial design system & themes
│   ├── js
│   │   └── main.js         # Theme sync, filters, scroll-spy, reveals & copy-email
│   ├── img                 # Flagship UI captures, app icons, and profile portrait
│   ├── video
│   │   └── koko-insights-demo.mp4  # 1080p Koko Digital Studio Insights product reel
│   └── resume.pdf          # Professional CV / Resume
└── README.md
```

---

## Local Development

```bash
git clone https://github.com/KasumbaElijah/iPortfolio.git
cd iPortfolio
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

---

## Updating Your CV / Resume

1. Export your updated resume as `resume.pdf`.
2. Replace `assets/resume.pdf`.
3. Commit and push to `main`:
   ```bash
   git add assets/resume.pdf
   git commit -m "Update professional resume"
   git push origin main
   ```

---

## Contact

* **Website**: [elijah.macz.tech](https://elijah.macz.tech)
* **Email**: [kasumbaelijah8402@gmail.com](mailto:kasumbaelijah8402@gmail.com)
* **WhatsApp**: [+256 700 174 951](https://wa.me/256700174951)
* **LinkedIn**: [Kasumba Elijah](https://www.linkedin.com/in/kasumba-elijah-3b3544224/)
* **GitHub**: [@KasumbaElijah](https://github.com/KasumbaElijah)

---
&copy; 2026 Kasumba Elijah. All rights reserved.
