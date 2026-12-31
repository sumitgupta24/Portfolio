# Sumit Gupta's portfolio

A complete React + Vite + TypeScript rebuild of the original static portfolio. The site includes an interactive engineering stack, Vutto experience, filterable projects, education, coding profiles, and direct contact actions.

## Run locally

Use Node.js 22.12 or newer (CI uses Node 22) and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production preview:

```sh
npm run build
npm run preview
```

The deployable output is `dist/`. Opening `index.html` directly from disk no longer runs the application.

## Modules

```text
src/
  main.tsx                  React entry point
  core/
    App.tsx                 Page composition
    config/profile.ts       Contact links and base-aware asset helper
    layout/                 Header, navigation, footer
    styles/                 Shared design tokens and responsive primitives
  components/               Reusable links, tags, section headings
  features/
    home/                   Hero and interactive system diagram
    experience/             Roles and contribution data
    projects/               Project data, filters, previews, archive
    about/                  Personal story, education, capabilities, profiles
    contact/                Email and clipboard interaction
public/
  images/                   Original project and personal images
  documents/                Existing résumé PDF
tests/                      Browser and accessibility tests
```

Features own their components, data, and styles. Shared components stay independent of feature modules. Experience and project copy can be edited in the corresponding `*.data.ts` files. Contact details live in `src/core/config/profile.ts`.

## Validation

```sh
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright tests the production build at desktop (1440px), tablet (768px), and mobile (390px) widths. It checks role dates, asset and résumé responses, diagram selection, project categories/archive, clipboard success/failure, keyboard navigation, reduced motion, horizontal overflow, and WCAG A/AA rules through axe. Screenshots and traces are written to ignored test output directories. Chromium mobile emulation is not a substitute for physical iOS/Android testing.

## Deployment

The repository currently lists Vercel as its homepage and also has a legacy GitHub Pages deployment. Both build configurations are included. Live hosting settings are not changed by this PR.

### Vercel

`vercel.json` selects Vite, `npm ci`, `npm run build`, and `dist/`. Use the repository root as the project root and Node 22. Keep `VITE_BASE_PATH` unset for a root-domain deployment. Review a branch preview before merging.

### GitHub Pages

Before merging, change **Settings → Pages → Build and deployment → Source** from **Deploy from a branch** to **GitHub Actions**. This is necessary because the source is now a Vite application that must be built. Leaving the legacy source in place would publish the unbuilt entry point.

The Pages workflow builds with `VITE_BASE_PATH=/Portfolio/` and publishes `dist/` after a push to `main`. The same workflow can be run manually from `main`. It cannot deploy the revamp branch. For a future custom domain or user-site repository, change the workflow base path to `/`.

For a local Pages build in PowerShell:

```powershell
$env:VITE_BASE_PATH = '/Portfolio/'
npm run build
npm run preview
# Open http://127.0.0.1:4173/Portfolio/
Remove-Item Env:VITE_BASE_PATH
```

See the [official Vite deployment guide](https://vite.dev/guide/static-deploy) for hosting details.

## Content notes

- Vutto dates and responsibilities come from the owner. No impact numbers or internal architecture are invented.
- The hero diagram illustrates the owner's toolkit; it is not Vutto's production topology.
- The existing résumé PDF is preserved. Replace the PDF when a résumé with the new employment history is ready.
- Project demos are external services and may be unavailable independently of this portfolio.
- Email opens the visitor's mail application. Copying uses the browser clipboard API and includes a fallback when access is blocked. No contact form backend or tracking is included.
- Fonts are served locally through Fontsource packages. No font CDN is needed.

## Contribution rules

Create work branches from the latest `origin/main` with `feat/`, `fix/`, `revamp/`, or `chore/`. Commit through the owner's authenticated GitHub CLI, submit a PR, and leave merging to the owner. Never push directly to `main` or `master`.
