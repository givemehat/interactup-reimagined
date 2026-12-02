# InteractUp Nexus — Reimagining `interactup.in`

> **A mature, stakeholder-driven digital launchpad for [InteractUp](https://www.interactup.in), a registered national-level youth empowerment NGO.**  
> Built for the **InteractUp Nexus National Hackathon (Round 1)** by **Team `givemehat`**.

[![Live Website](https://img.shields.io/badge/Live_Demo-GitHub_Pages-1E3A8A?style=for-the-badge)](https://givemehat.github.io/interactup-reimagined/)
[![Watch Walkthrough](https://img.shields.io/badge/Walkthrough-YouTube-DC2626?style=for-the-badge)](https://youtu.be/mmT0Y1MTHiY?si=QQ09yWVhKbPihzKY)
[![React 19](https://img.shields.io/badge/React-19-0EA5E9?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-2563EB?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0D9488?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## Quick Links for Judges

| Resource | Link |
|---|---|
| **Live Deployed Website** | https://givemehat.github.io/interactup-reimagined/ |
| **Walkthrough Video (YouTube)** | https://youtu.be/mmT0Y1MTHiY?si=QQ09yWVhKbPihzKY |
| **Walkthrough Video (Google Drive)** | https://drive.google.com/file/d/1cgp9z12qe_EWo-WZ8oyTPQYrAAtOGenO/view?usp=sharing |
| **Submission Materials Folder** | https://drive.google.com/drive/folders/1WBxm7193-45BNB4zGwz_m48LJWiOxgce?usp=sharing |

---

## Why Reimagine InteractUp?

InteractUp serves four distinct stakeholder groups, yet traditional NGO websites show everyone the exact same static landing page. **InteractUp Nexus** reorganizes the entire experience around **who the visitor is**—turning passive browsing into clear, role-specific action.

| Stakeholder Track | What They See Immediately | Primary Action |
|---|---|---|
| **Students & Young Professionals** | National hackathons, Founder's Office internships, PPO tracks, and proof-of-work portfolios | Explore challenges & apply |
| **Colleges & Institutions** | Turnkey Campus Chapter playbooks, co-hosted national events, and placement readiness metrics | Launch a Campus Chapter |
| **Companies, Brands & Partners** | Signal-first hiring challenges, CSR impact transparency, and Gen-Z engagement labs | Partner / sponsor a track |
| **Communities & Entrepreneurs** | International Development Society (IDS) delegations, Youth Summits, and founder circles | Connect community / venture |

---

## Key Features Implemented

1. **Interactive Constellation Hero (`src/components/NexusCanvas.tsx`)**
   - A subtle, 60fps cursor-reactive HTML5 Canvas particle network representing students, campuses, brands, and communities connecting in real time.
2. **Dynamic Four-Stakeholder Track Switcher (`src/App.tsx`)**
   - Switching between **Students**, **Colleges**, **Brands & Partners**, and **Communities** updates the hero headline, impact KPIs, call-to-action, and the 3-card pillar breakdown instantaneously without page reloads.
3. **Filterable Competitions & Summits Explorer (`src/App.tsx`)**
   - Search bar + category filters (`All`, `Hackathon`, `Summit`, `Leadership`, `Case & Brand`).
   - Clicking **View Program Brief** opens a clean detail modal with highlights, deadlines, and direct application flow.
4. **Adaptive Stakeholder Onboarding Portal (`src/components/ActionDrawer.tsx`)**
   - A role-aware registration/partnership modal that adjusts form labels and placeholders per stakeholder and generates an instant Reference ID (e.g., `IU-XXXXX`) upon submission.
5. **Mature Institutional UI (`src/index.css`)**
   - Clean light-editorial palette (`#F8FAFC` background, `#FFFFFF` cards, Royal Navy `#1E3A8A` + Teal `#0D9488` accents) paired with `Plus Jakarta Sans` and `Inter` typography, built mobile-first.

---

## Project Structure (For Developers)

```text
interactup-reimagined/
├── .github/workflows/
│   └── deploy.yml              # Automated GitHub Actions build -> GitHub Pages deploy
├── src/
│   ├── components/
│   │   ├── ActionDrawer.tsx    # Role-adaptive onboarding modal + Reference ID generator
│   │   └── NexusCanvas.tsx     # Cursor-reactive HTML5 Canvas network background
│   ├── data/
│   │   └── interactupData.ts   # Typed content for 4 audiences, programs & impact model
│   ├── App.tsx                 # Main layout, audience switcher, filters & modals
│   ├── index.css               # Tailwind CSS v4 + surface card styles
│   └── main.tsx                # React entry point
├── index.html                  # Google Fonts & SEO metadata
├── package.json                # Dependencies & npm scripts
├── tsconfig.json               # Strict TypeScript configuration
└── vite.config.ts              # Vite config (base: '/interactup-reimagined/')
```

---

## Getting Started Locally (Beginner-Friendly)

### Prerequisites
- **Node.js** `v20+` (verified on `v25.6.1`)
- **npm** `v10+`

### 1. Clone & Install
```bash
git clone https://github.com/givemehat/interactup-reimagined.git
cd interactup-reimagined
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open the local URL printed in your terminal (usually `http://localhost:5173/interactup-reimagined/`).

### 3. Build for Production
```bash
npm run build
```
This runs TypeScript typechecking (`tsc -b`) and bundles the static site into `dist/`.

### 4. Customize Content Easily
All audience tracks, KPI metrics, competitions, and impact stages live in a single typed file: [`src/data/interactupData.ts`](src/data/interactupData.ts). Editing or adding a new program requires no changes to UI components.

---

## Tech Stack & AI Tools Disclosure

- **Tech Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React Icons, HTML5 Canvas, and GitHub Actions → GitHub Pages.
- **AI Tools Disclosure:** An AI coding assistant (Antigravity, an LLM-based tool) was used as a support tool for UI scaffolding, component structuring, copy refinement, and TypeScript build verification. The concept, four-audience architecture, design direction, walkthrough recording, and final review/deployment were directed and verified by the author.
