<div align="center">

# Muhammad Waqas — Applied AI Engineer

**Portfolio of an Applied AI Engineer building production multi-agent AI automation, AI agents and voice agents.**

*Dark & gold design · animated project scenes · static case studies · SEO, AEO & GEO ready*

<br>

[![Live Site](https://img.shields.io/badge/Live_Site-muhammadwaqas1234.github.io-f0c384?style=for-the-badge&logo=githubpages&logoColor=black)](https://muhammadwaqas1234.github.io/personal-portfolio/)

![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_5-646CFF?style=flat-square&logo=vite&logoColor=white)
![CSS](https://img.shields.io/badge/Plain_CSS-264de4?style=flat-square&logo=css3&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed_on-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)

</div>

---

## About me

I'm **Muhammad Waqas** (Rai Vikii), an Applied AI Engineer at **Techclomate** in Islamabad, Pakistan, since March 2025. Every system I ship is a production multi-agent AI automation system: voice and chat agents, agentic RAG, MCP integrations, fine-tuned open-source models on CUDA, AI cost optimisation and deployment on Google Cloud.

**Live site:** [muhammadwaqas1234.github.io/personal-portfolio](https://muhammadwaqas1234.github.io/personal-portfolio/) · **About & FAQ:** [/about/](https://muhammadwaqas1234.github.io/personal-portfolio/about/)

---

## Featured projects

Each project has an animated cover on the homepage and its own case study page.

| Project | What it does | Case study |
| :--- | :--- | :--- |
| **Saino** | AI receptionist: one agent brain for calls and chat. Books, cancels and reschedules, messages the owner, adapts to the caller's mood | [Read](https://muhammadwaqas1234.github.io/personal-portfolio/projects/saino/) |
| **Copilot** | Voice control for a garage CRM: job cards, vehicles and schedules by speaking | [Read](https://muhammadwaqas1234.github.io/personal-portfolio/projects/copilot/) |
| **Neo** | Agentic photo culling and editing inside a photography CRM | [Read](https://muhammadwaqas1234.github.io/personal-portfolio/projects/neo/) |
| **Clodio** | MCP connects the app to Claude and Codex to run social media; learns from every correction | [Read](https://muhammadwaqas1234.github.io/personal-portfolio/projects/clodio/) |
| **Numo** | Diet, fitness and health AI grounded in verified sources | [Read](https://muhammadwaqas1234.github.io/personal-portfolio/projects/numo/) |
| **SCAI** | Agentic RAG: chat with your PDFs and get page-level citations | [Read](https://muhammadwaqas1234.github.io/personal-portfolio/projects/scai/) |
| **Haskh** | OCR for scanned documents, including Urdu Nastaliq, into editable files | [Read](https://muhammadwaqas1234.github.io/personal-portfolio/projects/haskh/) |

---

## Blog

Build notes on the systems above, written answer-first for search and AI assistants:

- [How I built an AI receptionist that handles calls and chat with one agent brain](https://muhammadwaqas1234.github.io/personal-portfolio/blog/ai-receptionist-one-agent-brain/)
- [Agentic RAG explained: a chat-with-your-PDFs system that cites its sources](https://muhammadwaqas1234.github.io/personal-portfolio/blog/agentic-rag-chat-with-pdfs-citations/)
- [Using MCP to build a social media AI that learns from its mistakes](https://muhammadwaqas1234.github.io/personal-portfolio/blog/mcp-social-media-ai-learns-from-mistakes/)

---

## Site features

- **Quiet-luxury design:** dark background, gold primary, forest-green accents, Vikii logo tinted with CSS masks
- **Compact panel sections:** About, Experience, Skills, Services, Projects, Certifications, Contact
- **Animated project scenes:** each cover is a static image plus a live SVG/CSS motion layer (`src/components/CoverFx.jsx`), shared by the homepage and the case studies
- **Project-themed 3D gutter animations** in pure CSS, hidden on narrow screens
- **Static case-study pages** generated at build time: overview, challenge, features, step-flow diagram, stack, role, FAQ, product screens
- **Search-ready:** unique titles and descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD (Person, ProfilePage, CreativeWork, FAQPage, BreadcrumbList), sitemap with images, `llms.txt`, AI crawlers allowed, favicons in Google's sizes
- **Performance:** WebP images, no animation library, animations pause when off-screen or the tab is hidden
- **Accessibility:** skip link, visible focus rings, readable contrast, `prefers-reduced-motion` support
- **One data file:** all homepage text lives in `src/data/content.js`, case-study text in `src/data/case-studies.js`

---

## Tech stack

| Layer | Technology |
| :--- | :--- |
| UI | React 18 |
| Build | Vite 5, plus a post-build Node script for static pages |
| Styling & motion | Plain CSS (panel design system, CSS 3D, keyframes), SVG |
| Typing effect | Typed.js |
| Static pages | `scripts/seo-pages.mjs` (React server rendering for cover motion, esbuild) |
| Hosting & CI/CD | GitHub Pages via GitHub Actions |

---

## Project structure

```
personal-portfolio/
├── .github/workflows/deploy.yml     # Build & deploy to GitHub Pages on push to main
├── index.html                       # Meta, Open Graph, JSON-LD, viewport scaling
├── vite.config.js                   # Base path + dev server for the static pages
├── scripts/
│   └── seo-pages.mjs                # Generates case studies, blog, /about/, 404, llms.txt, sitemap
├── public/
│   ├── images/                      # Photos, logo, icons, project covers, case-study images
│   ├── google*.html                 # Search Console verification (do not remove)
│   ├── robots.txt
│   └── site.webmanifest
└── src/
    ├── App.jsx                      # Page layout
    ├── usePauseOffscreen.js         # Pauses animations that aren't visible
    ├── styles.css                   # Core design system
    ├── styles/                      # Panel and backdrop styles
    ├── data/
    │   ├── content.js               # ★ Homepage content
    │   ├── case-studies.js          # ★ Case-study content and FAQs
    │   └── articles.js              # ★ Blog articles
    └── components/
        ├── Header.jsx · Home.jsx · Footer.jsx
        ├── CoverFx.jsx              # Animated motion layers for project covers
        ├── SideBackdrop.jsx         # 3D gutter animations
        ├── HeroBackdrop.jsx · Scene3D.jsx · Reveal.jsx
        └── panels/                  # About, Experience, Skills, Services, Projects, Contact
```

---

## Getting started

**Requirements:** Node.js 18+

```bash
git clone https://github.com/Muhammadwaqas1234/personal-portfolio.git
cd personal-portfolio
npm install
npm run dev        # http://localhost:5173/personal-portfolio/
```

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Dev server with hot reload; also serves the generated case-study pages |
| `npm run build` | Production build to `dist/`, then generates the static SEO pages |
| `npm run preview` | Preview the production build locally |

---

## Editing content

- **Homepage text, projects, skills, services, certificates:** `src/data/content.js`
- **Case studies and FAQs:** `src/data/case-studies.js` (pages regenerate automatically in dev)
- **Blog articles:** `src/data/articles.js`
- **Images:** `public/images/` (project covers in `projects/`, case-study screens in `case/`)

---

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. The site is served at `/personal-portfolio/`; for a custom domain, change `base` in `vite.config.js` to `'/'`.

---

## Contact

- **Email:** raiwaqasabid@gmail.com
- **LinkedIn:** [Muhammad Waqas](https://www.linkedin.com/in/muhammad-waqas-111a68212)
- **GitHub:** [@Muhammadwaqas1234](https://github.com/Muhammadwaqas1234)
- **Instagram:** [@rai_waqas_1](https://www.instagram.com/rai_waqas_1/)

<div align="center">
<br>
<sub>© 2027 Muhammad Waqas · Applied AI Engineer</sub>
</div>
