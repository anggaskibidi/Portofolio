# Angga — Personal Portfolio

A personal portfolio for collecting my projects, experiments, and learning progress across software development and creative work.

The site brings together coding projects, UI/UX, graphic design, video editing, and cybersecurity interests in one place. It is still a work in progress, so the content and features may change over time.

## Features

- Personal introduction and learning timeline
- Featured projects and a project explorer
- Search, category filters, and sorting
- Project detail dialog with technology and project information
- Skills and tools grouped by category
- Light and dark themes
- Responsive layout with scroll-based reveal effects
- Matcha-inspired decorative elements and corner mascot
- Subtle interface sounds generated with the Web Audio API
- Reduced-motion support

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS 4, custom CSS |
| Animation | Motion |
| Icons | Lucide React |
| Testing | Node.js test runner, tsx |

## Getting Started

### Requirements

- Node.js 22 or later
- npm

### Installation

```bash
git clone https://github.com/anggaskibidi/Portofolio.git
cd Portofolio
npm install
```

### Development

```bash
npm run dev
```

Open the local URL shown in the terminal. The development server uses port `3000` by default.

### Production Build

```bash
npm run build
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript checks and build the app |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript checks |
| `npm test` | Run utility tests |
| `npm run clean` | Remove generated build output |

## Updating Portfolio Content

Most of the portfolio content is separated from the UI components.

| File | Purpose |
| --- | --- |
| `src/app/data/profile.ts` | Profile, introduction, contact details, and timeline |
| `src/app/data/projects.ts` | Project entries, categories, dates, technologies, and links |
| `src/app/data/skills.ts` | Skill groups and skill-level labels |

### Adding a project

Add a new object to the `PROJECTS` array in `src/app/data/projects.ts`.

A project can include:

- `id`: unique numeric identifier
- `title`: project name
- `cat`: project category
- `date`: project date
- `status`: current development status
- `desc`: short description
- `stack`: technologies or tools used
- `feat`: whether it appears in the featured section
- `image` and `imageAlt`: optional project image and alternative text
- `repoUrl` and `demoUrl`: optional repository and live demo links
- `details`: optional extended project information for the detail dialog

Available categories: `Coding`, `UI/UX`, `Graphic`, `Video`, `Cyber`, `Experiment`, and `Other`.

Keep project information up to date. Work in progress can be labelled clearly in its status.

## Project Structure

```text
Portofolio/
├── public/
│   ├── assets/              # Static assets
│   ├── images/              # Profile and other images
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── components/      # Page sections and interface components
│   │   ├── data/            # Profile, project, and skill content
│   │   ├── hooks/           # Reusable React hooks
│   │   └── utils/           # Filtering, sound, theme, and UI utilities
│   ├── assets/              # Source assets and brand elements
│   ├── styles/              # Design tokens, layout, and animations
│   ├── main.tsx             # React application entry point
│   └── index.css            # Global stylesheet entry
├── .env.example
├── index.html
├── netlify.toml
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Deployment

The repository includes configuration for both Netlify and Vercel.

- Build command: `npm run build`
- Output directory: `dist`

## Notes

- Do not commit private keys or local `.env` files.
- Keep project descriptions, statuses, and links accurate.
- The portfolio is an ongoing personal project; not every listed project is finished or publicly available yet.

---

Built by [Angga Subekti](https://github.com/anggaskibidi).
