# CLAUDE.md — Skaiscraper Landing Page

This file tells Claude Code everything it needs to know about this project.
Read it fully before making any changes.

---

## Project Overview

**Company:** Skaiscraper LLC — skaiscraper.tech
**Purpose:** Landing page for a Philadelphia-based software company serving government and nonprofit clients.
**Stack:** React + Vite · Tailwind CSS · Vercel

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Deployment | Vercel (from GitHub) |
| Language | JavaScript (JSX) — no TypeScript unless asked |
| Package manager | npm |

---

## Project Structure

```
skaiscraper/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Nav.jsx
│   │   ├── Hero.jsx
│   │   ├── Team.jsx
│   │   ├── Services.jsx
│   │   ├── Why.jsx
│   │   ├── Process.jsx
│   │   └── Contact.jsx
│   ├── data/
│   │   └── team.js          # team member data
│   ├── assets/
│   │   └── photos/          # drop real photos here when ready
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Tailwind directives only
├── index.html
├── tailwind.config.js
├── vite.config.js
├── CLAUDE.md
└── package.json
```

---

## Design System

The design is **mono-coded, editorial, black & white**. Reference: `skaiscraper.html` in this repo for the full visual spec.

### Colors
Only use these — do not introduce new colors without being asked:

```js
// tailwind.config.js — extend with:
colors: {
  'sk-black':    '#0c0c0c',
  'sk-black2':   '#161616',
  'sk-black3':   '#1e1e1e',
  'sk-white':    '#ffffff',
  'sk-off':      '#f5f3ef',
  'sk-lighter':  '#f0ede8',
  'sk-light':    '#e8e5e0',
  'sk-border':   '#e0ddd8',
  'sk-border-d': '#2a2a2a',
  'sk-mid':      '#8a8580',
}
```

### Typography
- **Font:** JetBrains Mono — loaded from Google Fonts
- **All text is monospace** — no sans-serif or serif unless explicitly asked
- Add to `index.html`: `<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,700;1,300&display=swap" rel="stylesheet"/>`
- Set `font-family: 'JetBrains Mono', monospace` as the base in `index.css`

### Key design rules
- **Ghost text** = outline-only text: use `text-transparent` + `[-webkit-text-stroke:1.5px_#0c0c0c]` in Tailwind arbitrary props
- **Section labels** = 9px, uppercase, tracking-[0.22em], text-sk-mid
- **Section titles** = large, font-bold, tracking-[-0.04em], tight line-height
- **Borders** = always 1px, color `sk-border` (light sections) or `sk-border-d` (dark sections)
- **No rounded corners** anywhere — this is a sharp, architectural aesthetic
- **No shadows** — depth comes from borders and contrast only
- **Hover states** = subtle: border-color shift, opacity change, or letter-spacing nudge only

---

## Components

### Nav
- Fixed, top-0, white bg with backdrop-blur
- Logo: dot + "Skaiscraper" in mono uppercase
- Links: Team · Services · Process
- CTA button: "Get in touch" → scrolls to #contact
- On mobile (<768px): hide nav links, keep logo + CTA

### Hero
- Full viewport height (min-h-screen)
- White background
- Philly skyline SVG: faint line-art (opacity ~4–5%), positioned right side, architectural style
- Grid overlay: subtle 80px grid lines, opacity ~18%
- Headline: very large, tight, with one "ghost" (outline) word
- Bottom bar: 3 columns separated by borders — stat / what we do / where we come from

### Team
- Full black background section (`bg-sk-black`)
- 3-column grid, 1 card per person
- **Card structure:**
  - Top: photo area (aspect-ratio 3/4). Use `<img>` when photo available, placeholder div until then
  - Initials placeholder: centered initials in a circle, "Photo · coming soon" label below
  - Name overlay: absolute bottom of photo area, gradient fade from transparent to black
  - Body: role label → 3 data fields (current / expertise / track record) → skill tags
- Cards have 1px border `sk-border-d`, no rounding
- Hover: border lightens to `#404040`

**Team data lives in `src/data/team.js`** — edit data there, never hardcode in JSX:

```js
// src/data/team.js
export const team = [
  {
    id: 'ID-001',
    name: 'Vasyl Kazmenko',
    initials: 'VK',
    role: 'Co-Founder · QA Lead & Automation',
    photo: null, // swap to '/photos/vasyl.jpg' when ready
    current: 'Software Engineer · Fiserv\nKing of Prussia, PA',
    expertise: '8+ yrs in QA engineering across web & mobile (iOS/Android). Automation pipelines, CI/CD, cross-platform testing at enterprise scale.',
    track: 'Fiserv · Growers · Goldfish',
    tags: ['TypeScript', 'Selenium', 'CI/CD', 'API Testing', 'iOS/Android'],
  },
  {
    id: 'ID-002',
    name: 'Anthony Kim',
    initials: 'AK',
    role: 'Co-Founder · Lead Architect',
    photo: null,
    current: 'Lead Software Engineer · Fiserv CardConnect\nGreater Philadelphia',
    expertise: '18+ yrs spanning telecom billing (7M+ users at Comcast), digital forensics at Nuix, microservices on Kubernetes. 2× Hackathon Award winner.',
    track: 'Fiserv · Nuix · Comcast · T-Mobile · SK Telecom',
    tags: ['Java', 'Spring Boot', 'React', 'AWS', 'Kubernetes'],
  },
  {
    id: 'ID-003',
    name: 'Roman Marchuk',
    initials: 'RM',
    role: 'Co-Founder · Business Development',
    photo: null,
    current: 'Agency Founder\nGovernment & Nonprofit sector',
    expertise: 'Deep client-side domain knowledge across government and nonprofit organizations. Bridges the gap between mission and technology.',
    track: 'Full profile coming soon.',
    tags: ['Business Dev', 'Gov/Nonprofit', 'CRM', 'Agency Ops'],
  },
]
```

### Services
- Light off-white background (`bg-sk-off`)
- Header: 2-col grid — title left, intro paragraph right
- Service rows: 4-col grid — number / name / description / arrow
- Hover: arrow animates `translate(3px, -3px)`, name letter-spacing nudges

### Why
- White background
- 4-col grid of stat/reason cards
- Large ghost number (very light), bold title, body text
- 1px borders between cells

### Process
- Off-white background
- 2-col layout: title + description left, numbered steps right
- Steps separated by 1px borders

### Contact
- Full black background
- 2-col: large headline + CTA button left / info grid right
- Ghost text on headline second line
- Email button: white bg, black text, no rounding

### Footer
- Black background
- 1px border-top `#1a1a1a`
- 2 items: copyright left, domain right

---

## Philly Skyline SVG

The skyline SVG is a hand-crafted line-art of the Philadelphia skyline (Liberty Place 1 & 2, Comcast Center, Mellon/BNY, City Hall with clock, mid-rise buildings).

- Stored as an inline SVG component: `src/components/SkylineSVG.jsx`
- Props: `className` (for positioning/opacity overrides)
- Default: `opacity-[0.045]`, right-aligned in hero
- Stroke: `#0c0c0c`, stroke-width `0.8`, no fill
- ViewBox: `0 0 600 800`
- Do NOT replace or regenerate this SVG without being explicitly asked

---

## Tailwind Config

```js
// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        'sk-black':    '#0c0c0c',
        'sk-black2':   '#161616',
        'sk-black3':   '#1e1e1e',
        'sk-white':    '#ffffff',
        'sk-off':      '#f5f3ef',
        'sk-lighter':  '#f0ede8',
        'sk-light':    '#e8e5e0',
        'sk-border':   '#e0ddd8',
        'sk-border-d': '#2a2a2a',
        'sk-mid':      '#8a8580',
      },
      letterSpacing: {
        'section': '0.22em',
        'nav': '0.14em',
      },
    },
  },
  plugins: [],
}
```

---

## Vercel Deployment

- Connect GitHub repo to Vercel
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- No environment variables needed for the landing page

---

## Coding Rules for Claude Code

1. **One component per file.** Never put two components in one file.
2. **Data in `src/data/`, never hardcoded in JSX.** Team info, services list, process steps — all in data files.
3. **No inline styles.** Use Tailwind classes only. Use arbitrary values `[value]` for one-offs.
4. **No new dependencies** without asking first.
5. **No TypeScript** — plain JSX only unless explicitly asked to migrate.
6. **No rounded corners** — `rounded-none` everywhere, never `rounded` or `rounded-md`.
7. **No shadows** — never use `shadow-*` classes.
8. **Preserve the SVG** — never regenerate or simplify the Philly skyline SVG.
9. **Mobile-first** — all components must be responsive. Stack to single column below 768px.
10. **Photo swap pattern** — team photos use this pattern:
    ```jsx
    {member.photo
      ? <img src={member.photo} alt={member.name} className="w-full h-full object-cover grayscale" />
      : <PhotoPlaceholder initials={member.initials} />
    }
    ```
11. **Scroll behavior** — nav links use `href="#section-id"`, smooth scroll set in CSS (`scroll-behavior: smooth` on `html`).
12. **Animations** — CSS only, no animation libraries. Fade-up on hero elements using `@keyframes` in `index.css`. Keep it subtle.

---

## What's Placeholder / TODO

- [ ] Real photos for all 3 team members → `src/assets/photos/`
- [ ] Roman Marchuk's full bio and background
- [ ] Real contact email confirmed
- [ ] Domain live at skaiscraper.tech
- [ ] favicon / og:image

---

## Reference File

`skaiscraper.html` — the complete single-file design reference. When in doubt about a visual detail, check this file. It is the source of truth for the design.
