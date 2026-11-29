# Angga — Personal Portfolio

A personal portfolio built to bring together my work, experiments, and learning progress in one place.

The site covers web development, UI/UX, graphic design, video editing, and cybersecurity experiments. It is designed as an evolving space: projects and skills can be updated as I learn and build new things.

## Overview

- Personal introduction and learning timeline
- Featured projects and a searchable project explorer
- Category filters and sorting
- Project detail modal for additional context
- Skills and tools grouped by area
- Contact section with email-copy interaction
- Light and dark themes
- Responsive layout with motion effects and reduced-motion support

## Tech Stack

| Area | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS 4, custom CSS |
| Animation | Motion |
| Icons | Lucide React |
| AI integration | Google GenAI SDK |

## Getting Started

### Requirements

- Node.js (compatible with the installed Vite version)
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

Open the local URL printed by Vite. The development server is configured to use port `3000`.

### Production Build

```bash
npm run build
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript checks |
| `npm test` | Run utility tests |
| `npm run clean` | Remove generated build output |

## Updating Portfolio Content

Most portfolio content is kept in the data files, so basic updates do not require editing the page components.

| File | Purpose |
| --- | --- |
| `src/app/data/profile.ts` | Name, introduction, about section, contact details, and timeline |
| `src/app/data/projects.ts` | Project entries, categories, dates, technologies, and detail copy |
| `src/app/data/skills.ts` | Skill groups and skill-level labels |

### Adding a project

Add an entry to the `PROJECTS` array in `src/app/data/projects.ts`.

Each project supports:

- `id`: unique numeric identifier
- `title`: project name
- `cat`: one of the available categories
- `date`: project date in `YYYY-MM` format
- `status`: current project status
- `desc`: short description
- `stack`: technologies or tools used
- `feat`: whether the project appears in the featured section
- `image`, `repoUrl`, `demoUrl`: optional project media and links
- `details`: optional extended project information

Available categories are `Coding`, `UI/UX`, `Graphic`, `Video`, `Experiment`, and `Other`.

The current project entries are starter placeholders. Replace them with real work before presenting the portfolio publicly.

## Environment Variables

The repository includes an `.env.example` file for environment-specific configuration.

If you use the Google GenAI integration, create a local `.env` file and provide your own `GEMINI_API_KEY`. Keep API keys private and never commit them to the repository.

```env
GEMINI_API_KEY=your_api_key
```

`APP_URL` is used by hosted environments that provide a public application URL. Configure it only when your deployment setup requires it.

## Project Structure

```text
Portofolio/
├── public/                 # Public static files
├── src/
│   ├── app/
│   │   ├── components/     # Portfolio sections and UI components
│   │   ├── data/           # Profile, project, and skill content
│   │   ├── hooks/          # Reusable React hooks
│   │   └── utils/          # Filtering and UI utilities
│   ├── assets/             # Project assets
│   ├── styles/             # Design tokens, layout, and animations
│   ├── App.tsx             # Application entry component
│   ├── index.css           # Global stylesheet entry
│   └── main.tsx            # React application bootstrap
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Notes

- Do not commit `.env` files or private API keys.
- Keep project descriptions and links accurate; unfinished work should be labelled accordingly.
- The portfolio is a work in progress and will change as new projects are added.

---

Built by [Angga Subekti](https://github.com/anggaskibidi).
