# Sayeed Anwar — Personal Portfolio

A premium, dark-themed, single-page portfolio for **Sayeed Anwar** — AI & ML student
(B.Tech CSE, AI & ML, Galgotias University, 2nd Year) and aspiring AI/ML Engineer.

Built with **React 19 + Vite 8**, custom CSS (no Tailwind), **lucide-react** icons and
**framer-motion** for subtle reveal animations. The hero visual is a lightweight
pure CSS/SVG neural-network illustration around Sayeed's real profile photo
(`public/profile.png`) — no heavy 3D library, no stock photo.

## Run locally

```bash
npm install
npm run dev      # local preview — Vite prints the URL, usually http://localhost:5173
npm run build    # production build (output in dist/)
npm run preview  # serve the production build locally
```

## What's inside

- Slim glass navbar — photo avatar + name and role on the left, nav links in a dark
  pill container in the centre, nothing on the right (no "Available for Hire" pill).
  Home, About, Experience, Skills, Projects, Contact (in that order), with
  active-section highlighting and a mobile menu.
- Hero — fully centred: role pill, two-line name heading (second line in a blue→cyan
  gradient), title, intro, centred buttons (Explore Projects / Download Resume
  (Coming Soon) / Get In Touch), social links, and a subtle neural-network glow
  below the content. No photo in the hero.
- About — centred header, then a two-card row (2:1): left card with Sayeed's photo
  (~140px, glowing ring) beside the exact bio; right card with his education at
  Galgotias University and a checklist of verified facts only. No philosophy card,
  no statistics strip.
- Experience and Education — combined section: one wide card on a vertical timeline,
  B.Tech (AI & ML), Galgotias University, Currently in 2nd Year, with a checklist
  of verified learning focus. No invented experience, dates, or scores.
- Skills — "Tools, Technologies & Tech Stack": 2×2 grid of group cards (Programming
  (C++, Python), CS Fundamentals (Data Structures & Algorithms), AI & Emerging
  Technologies (AI, ML, Computer Vision), Developer Tools (Git, GitHub, VS Code)),
  each with 2-per-row skill tiles. No percentages, progress bars, or proficiency
  labels. Coding Profile subsection with **Codolio only**:
  https://codolio.com/profile/Sayeedcodoliyo
- Projects — left-aligned split header (no filters), one featured project only:
  **VeriSight AI — Multimodal Fake News & Deepfake Detection System**, with
  Sayeed's verified description and tech stack
  (Python, PyTorch, Transformers, NLP, OpenCV, FastAPI, React).
- Contact — Email / GitHub / LinkedIn cards plus the message form (Formspree, see below).
- Footer in two rows (brand + section links + Back to top; copyright + credit) with
  dynamic current year, and a scroll-to-top button.

Layout note: the structure and alignment follow the reference portfolio's layout
language (centred 1230px container, pill eyebrows, gradient headings, two-card
About, 2×2 skills grid, timeline card). Its text, personal details, branding,
orange accent, philosophy section, stats, proficiency labels, and "Available for
Hire" pill were deliberately NOT copied — all content and colours are Sayeed's own.

## How to update later

All personal data lives in one place: **`src/data/portfolio.js`**

| To change… | Edit |
|---|---|
| Name, bio, education, email, social links | `src/data/portfolio.js` → `personal` |
| Skills | `src/data/portfolio.js` → `skillCategories` |
| Featured project | `src/data/portfolio.js` → `project` |
| Contact cards | `src/data/portfolio.js` → `contactCards` |
| Nav order / labels | `src/data/portfolio.js` → `navLinks` |
| Colours, spacing, responsive rules | `src/index.css` |
| Page title / SEO meta | `index.html` |

**Resume:** there is no resume PDF in the project. When the real PDF is ready, add it to
`public/` (e.g. `public/Sayeed-Anwar-Resume.pdf`) and wire the Hero "Download Resume"
button in `src/components/Hero/Hero.jsx` to link to it instead of showing "Coming Soon".

**Profile photo:** Sayeed's real photo is at `public/profile.png` (720×720, optimised)
and shown in the Hero (`src/components/Hero/Hero.jsx`, `personal.profilePhoto`).
To replace it, overwrite `public/profile.png` with the new photo.

**Contact form (Formspree):** the form reads only the environment variable
`VITE_FORMSPREE_ENDPOINT` — no endpoint is hardcoded in the source. It is set locally
in `.env` (git-ignored) to `https://formspree.io/f/xzerqyow`, so the form is now enabled.
For Vercel, set the same variable in the Vercel project settings (Environment Variables)
— the `.env` file is not committed, so Vercel needs its own copy.

## GitHub & Vercel (future — not deployed yet)

Repository: https://github.com/sayeedverse/portfolio

1. Initialise git in this folder (if not already), commit, and push to that repository:
   ```bash
   git init
   git add .
   git commit -m "Build premium portfolio"
   git branch -M main
   git remote add origin https://github.com/sayeedverse/portfolio.git
   git push -u origin main
   ```
2. In Vercel: **Add New → Project → Import** the `sayeedverse/portfolio` repository.
   Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
3. Add the environment variable `VITE_FORMSPREE_ENDPOINT` in Vercel before deploying
   if the contact form should work.
4. Deploy from Vercel and wait for approval before any production deployment.

**Domain:** the preferred future domain is `sayeedanwar.com`. It is **not** owned or
configured here — do not purchase or configure it until Sayeed confirms. When ready,
add it under the Vercel project's Domains settings.

## Pending inputs (needed from Sayeed)

- Actual resume PDF (the Download Resume button shows "Coming Soon" until then —
  Sayeed confirmed on 2026-11-29 to keep it as Coming Soon for now).
- Nothing else is pending: profile photo, Formspree endpoint, and verified VeriSight AI
  details have all been provided and added.
