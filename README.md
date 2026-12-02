# InteractUp Nexus — Reimagining `interactup.in`

> **A stakeholder-driven digital launchpad for [InteractUp](https://www.interactup.in), a registered national-level youth empowerment NGO.**  
> Built by **Rajnish Singh (`givemehat`)** for the **InteractUp Nexus National Hackathon (Round 1)**.

[![Live Website](https://img.shields.io/badge/Live_Demo-GitHub_Pages-1E3A8A?style=for-the-badge)](https://givemehat.github.io/interactup-reimagined/)
[![Watch Walkthrough](https://img.shields.io/badge/Walkthrough-YouTube-DC2626?style=for-the-badge)](https://youtu.be/mmT0Y1MTHiY?si=QQ09yWVhKbPihzKY)
[![React 19](https://img.shields.io/badge/React-19-0EA5E9?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-2563EB?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0D9488?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## Quick Links

| Resource | Link |
|---|---|
| **Live Deployed Website** | https://givemehat.github.io/interactup-reimagined/ |
| **Walkthrough Video (YouTube)** | https://youtu.be/mmT0Y1MTHiY?si=QQ09yWVhKbPihzKY |
| **Walkthrough Video (Google Drive)** | https://drive.google.com/file/d/1cgp9z12qe_EWo-WZ8oyTPQYrAAtOGenO/view?usp=sharing |
| **Submission Materials Folder** | https://drive.google.com/drive/folders/1WBxm7193-45BNB4zGwz_m48LJWiOxgce?usp=sharing |

---

## Why I Reimagined InteractUp

InteractUp serves four very different groups, yet its current website shows every visitor the same static landing page. When I started designing **InteractUp Nexus**, my goal was to turn that single page into a **role-aware national launchpad** where each visitor immediately sees what matters to them and has a clear next step.

| Stakeholder Track | What They See Immediately | Primary Action |
|---|---|---|
| **Students & Young Professionals** | National hackathons, Founder's Office internships, PPO tracks, and proof-of-work portfolios | Explore challenges & apply |
| **Colleges & Institutions** | Turnkey Campus Chapter playbooks, co-hosted national events, and placement readiness metrics | Launch a Campus Chapter |
| **Companies, Brands & Partners** | Signal-first hiring challenges, CSR impact transparency, and Gen-Z engagement labs | Partner / sponsor a track |
| **Communities & Entrepreneurs** | International Development Society (IDS) delegations, Youth Summits, and founder circles | Connect community / venture |

---

## What I Built

1. **Interactive Constellation Hero (`src/components/NexusCanvas.tsx`)**
   - A subtle, 60fps cursor-reactive HTML5 Canvas particle network representing students, campuses, brands, and communities coming together.
2. **Dynamic Four-Stakeholder Track Switcher (`src/App.tsx`)**
   - Switching between **Students**, **Colleges**, **Brands & Partners**, and **Communities** updates the hero headline, impact KPIs, call-to-action, and the 3-card pillar breakdown instantaneously without reloading the page.
3. **Filterable Competitions & Summits Explorer (`src/App.tsx`)**
   - Search bar + category filters (`All`, `Hackathon`, `Summit`, `Leadership`, `Case & Brand`).
   - Clicking **View Program Brief** opens a clean detail modal with highlights, deadlines, and a direct application flow.
4. **Adaptive Stakeholder Onboarding Portal (`src/components/ActionDrawer.tsx`)**
   - A role-aware registration and partnership modal that changes its form fields for each stakeholder type and generates an instant Reference ID (e.g., `IU-XXXXX`) on submit.
5. **Institutional Editorial UI (`src/index.css`)**
   - A clean, light palette (`#F8FAFC` background, `#FFFFFF` cards, Royal Navy `#1E3A8A` + Teal `#0D9488` accents) with `Plus Jakarta Sans` and `Inter` typography, built mobile-first so it stays readable on phones and credible for an NGO.

---

## Project Structure

```text
interactup-reimagined/
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions build -> GitHub Pages deploy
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

## Getting Started Locally

### Prerequisites
- **Node.js** `v20+`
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
Runs TypeScript typechecking (`tsc -b`) and bundles the static site into `dist/`.

### 4. Customize Content
All audience tracks, KPI metrics, competitions, and impact stages live in one typed file: [`src/data/interactupData.ts`](src/data/interactupData.ts). You can add or edit any program without touching UI components.

---

## Author & AI Tools Disclosure

- **Author:** Rajnish Singh ([`@givemehat`](https://github.com/givemehat))
- **Tech Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide React Icons, HTML5 Canvas, and GitHub Actions → GitHub Pages.
- **AI Tools Disclosure:** I used an AI coding assistant (Antigravity, an LLM-based tool) as a support tool, not as the author of this project. The concept, the four-audience structure, and the design direction were decided by me. I used the assistant to speed up routine work: UI scaffolding, component structuring, copy refinement, and TypeScript build verification. I reviewed every output before keeping it, and I handled the walkthrough recording and the deployment myself.
