# BotCircuit Canvas

BotCircuit Canvas is a React and TypeScript frontend prototype for a visual
bot-conversation workflow builder. It includes the application shell, navigation,
flow-node components, canvas controls, and BotCircuit branding.

> **Project status:** This repository currently contains the frontend only. It
> does not include a backend, API, authentication, or data persistence. Some
> canvas controls are visual prototypes and may not yet perform an action.

## Design and demo

Replace the placeholder destinations below with the project's Figma file and
deployed demo URLs.

<a href="https://www.figma.com/" target="_blank" rel="noopener noreferrer">
  <img alt="Open Figma design" src="https://img.shields.io/badge/Figma-View%20design-8B5CF6?logo=figma&logoColor=white" />
</a>
&nbsp;
<a href="https://example.com/" target="_blank" rel="noopener noreferrer">
  <img alt="Open live demo" src="https://img.shields.io/badge/Live%20demo-Open%20app-2563EB?logo=googlechrome&logoColor=white" />
</a>

## Application screenshot

![BotCircuit Canvas application screenshot](frontend/src/assets/readme-imge.png)

## Features and components

- Responsive application shell with header and sidebar navigation.
- BotCircuit logo and bot avatar assets.
- Flow editor components for start, input, knowledge, reply, and condition
  nodes, with connecting edges.
- Toolbar, publish bar, and zoom controls for the editor interface.
- Tailwind CSS styling and Framer Motion animations.

The current app entry renders the shell. The flow editor components are
available in the source tree, but are not yet connected to the main app view.
The Publish button currently demonstrates a temporary status change and does
not publish data to a service.

## Requirements

- Node.js and npm. Use a Node.js release supported by the installed Vite version.
- Git, if you are cloning the repository.

Check your local versions:

```bash
node --version
npm --version
```

## Getting started

The Vite application and its `package.json` are in the `frontend/` directory.
Run these commands from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Keep the
development server running while you work.

### Available commands

Run these from `frontend/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement. |
| `npm run build` | Type-check the TypeScript project and create a production build in `frontend/dist/`. |
| `npm run preview` | Serve the production build locally. Run `npm run build` first. |
| `npm run lint` | Run ESLint against the frontend project. |

To check the project before submitting changes:

```bash
npm run lint
npm run build
```

### Installing packages

Install the exact dependency versions recorded in `package-lock.json` with
`npm ci`. When adding a package, run the command from `frontend/`:

```bash
npm install <package-name>
```

For a development-only tool:

```bash
npm install --save-dev <package-name>
```

Commit the corresponding changes to `package.json` and `package-lock.json`.

## Technology stack

All project packages are declared in `frontend/package.json` and installed by
`npm ci`.

- **Application dependencies:** `react`, `react-dom`, `framer-motion`, `clsx`,
  `tailwind-merge`, `tailwindcss`, `@tailwindcss/vite`.
- **Build and development dependencies:** `vite`, `@vitejs/plugin-react`,
  `@vitejs/devtools`, `@vitejs/devtools-rolldown`, `@vitejs/devtools-vite`.
- **TypeScript and lint dependencies:** `typescript`, `@types/node`,
  `@types/react`, `@types/react-dom`, `eslint`, `@eslint/js`,
  `typescript-eslint`, `eslint-plugin-react-hooks`,
  `eslint-plugin-react-refresh`, and `globals`.

## Project structure

```text
botcircuit-canvas/
├── README.md
└── frontend/
    ├── public/                     # Static files served as-is
    │   ├── favicon.svg
    │   └── icons.svg
    ├── src/
    │   ├── assets/                 # Imported images and other bundled assets
    │   ├── components/
    │   │   ├── canvas/             # Flow canvas, nodes, toolbar, and publish controls
    │   │   │   └── nodes/          # Individual flow node components
    │   │   ├── layout/             # App shell, header, sidebar, and user card
    │   │   └── ui/                 # Shared UI primitives such as icons
    │   ├── data/                   # Navigation, toolbar, and example flow data
    │   ├── hooks/                  # Reusable React hooks, including zoom state
    │   ├── lib/                    # Shared helpers, motion variants, and bezier utilities
    │   ├── types/                  # TypeScript types for flow nodes and edges
    │   ├── App.tsx                 # Root application component
    │   ├── index.css               # Global styles and Tailwind theme
    │   └── main.tsx                # React application entry point
    ├── index.html                  # Vite HTML entry point and font imports
    ├── package.json               # Dependencies and npm scripts
    ├── package-lock.json          # Locked npm dependency tree
    ├── vite.config.ts             # Vite plugins and `@` source alias
    ├── tsconfig*.json             # TypeScript configuration
    └── eslint.config.js           # ESLint configuration
```

## Where to make changes

| Change | Start here |
| --- | --- |
| Main app composition | `frontend/src/App.tsx` |
| Header, sidebar, or page layout | `frontend/src/components/layout/` |
| Flow editor canvas and edges | `frontend/src/components/canvas/FlowCanvas.tsx`, `FlowEdges.tsx` |
| A specific flow node | `frontend/src/components/canvas/nodes/` |
| Example node positions and connections | `frontend/src/data/flow.ts` |
| Sidebar navigation entries | `frontend/src/data/navItems.ts` |
| Toolbar entries | `frontend/src/data/toolbarItems.ts` |
| Zoom behavior | `frontend/src/hooks/useZoom.ts` |
| Shared icon component | `frontend/src/components/ui/Icon.tsx` |
| Global colors, fonts, and styles | `frontend/src/index.css` |
| Logos and images | `frontend/src/assets/` |

The `@/` import alias points to `frontend/src/`. For example:

```tsx
import logo from '@/assets/logo.png'
```

## Production build

Create and locally preview a production build:

```bash
cd frontend
npm ci
npm run build
npm run preview
```

Vite writes the generated static site to `frontend/dist/`. The repository's
`netlify.toml` configures Netlify to install dependencies from `frontend/`, run
`npm run build`, and publish `dist/`. It also includes an SPA fallback so
client-side routes can be refreshed directly.

### Deploying with Netlify

1. Push this repository to a Git provider supported by Netlify.
2. In Netlify, choose **Add new site → Import an existing project** and select
   the repository.
3. Keep the build settings from `netlify.toml`:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist` (relative to the base directory)
4. Deploy the site. Netlify will run the build again whenever the connected
   branch receives a new commit.

No environment variables are currently required by the frontend.
