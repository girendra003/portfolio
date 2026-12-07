# Girendra Sinsinwar · Backend Engineering Portfolio

**Go backend engineer building reliable financial systems.**

My personal portfolio showcases account onboarding, event-processing pipelines, search infrastructure, and engineering work at PACE Stock Broking Services. It combines a premium dark interface with an interactive distributed-systems hero, while keeping experience, project ownership, and contact details easy to find.

[Live website](https://girendra-sinsinwar.netlify.app) · [Source](https://github.com/girendra003/portfolio) · [GitHub](https://github.com/girendra003) · [LinkedIn](https://www.linkedin.com/in/girendra-sinsinwar-ba987a257/) · [Email](mailto:sinsinwargirendra003@gmail.com) · [Resume](public/Girendra-Sinsinwar-Resume.pdf)

![Girendra Sinsinwar — portfolio social preview](public/og.png)

## Features

- Interactive 3D network of services, event streams, and persistence nodes, with a static fallback and motion control.
- Six expandable project stories with visible contributions, technologies, and outcomes.
- Interactive conceptual Kafka pipeline with component explanations and a database-downtime demonstration.
- Categorized technical expertise, professional experience, education, and achievements.
- Real About portrait with optimized responsive images and a downloadable resume.
- Responsive layouts, keyboard focus styles, reduced-motion support, and locally served fonts.
- Static deployment with configurable SEO, Open Graph, and Twitter metadata.

## Tech stack

| Area        | Technologies                                               |
| ----------- | ---------------------------------------------------------- |
| Application | Next.js 16 App Router, React 19, TypeScript                |
| Styling     | Custom CSS, DM Sans, Space Grotesk, Lucide icons           |
| 3D          | Three.js, React Three Fiber                                |
| Motion      | GSAP / ScrollTrigger, Framer Motion, Lenis                 |
| Delivery    | Static HTML, CSS, JavaScript and assets exported to `out/` |

No backend, database, API key, or contact-form service is required.

## Run locally

Requirements: Node.js 22.9+ and npm. Python 3 is optional for static preview and export verification.

```sh
npm ci
npm run dev
```

Open **http://localhost:3000**.

## Configuration

Copy the supplied example if you want a local configuration file:

```sh
cp .env.example .env.local
```

| Variable               | Purpose                                                                                         |
| ---------------------- | ----------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | The final public HTTPS origin, used for canonical links and absolute social-preview image URLs. |

Leave the value empty for local work. Before deploying, set it to your actual hosting origin, such as `https://your-domain.example`, and rebuild. Use only the origin, without a path, query string, fragment, or credentials. Localhost and non-HTTPS URLs are rejected.

When unset, canonical and social-image URLs are omitted. `NEXT_PUBLIC_` values are public configuration; do not put secrets in them. Local environment files are ignored by Git, while `.env.example` is included.

## Build and validate

Run checks sequentially: the production build generates Next.js types used by the type checker.

```sh
npm run build
npm run lint
npm run typecheck
python3 scripts/verify_export.py
```

The export verifier checks section anchors, local asset paths, contact URLs, resume integrity, responsive portrait attributes, and the absence of abandoned assets and routes. It does not replace browser testing.

Preview the production export:

```sh
python3 -m http.server 3000 --directory out
```

Open **http://localhost:3000**. The exported site does not need a Node.js server, and this project does not use `next start`.

| Command             | Purpose                                  |
| ------------------- | ---------------------------------------- |
| `npm run dev`       | Start the local development server       |
| `npm run build`     | Create the production export in `out/`   |
| `npm run lint`      | Run ESLint                               |
| `npm run typecheck` | Check strict TypeScript types            |
| `npm run format`    | Format source and selected documentation |

## Project structure

```text
src/
  app/                  Page composition, metadata and global styles
  components/
    hero/               Deferred WebGL scene and static fallback
    layout/             Navigation, footer and motion runtime
    projects/           Project cards and conceptual architecture explorer
    sections/           About, work, experience, education and contact
  data/                 Profile, experience, skills and project content
public/
  images/               Two responsive portrait variants
  Girendra-Sinsinwar-Resume.pdf
  icon.svg              Favicon
  og.png                Social-preview image
  og.svg                Editable source for the social preview
resources/              Original resume and profile photo
scripts/                Static export verification
docs/                   Product requirements and validation notes
```

## Update the portfolio

- Edit `src/data/profile.ts` for contact links, skills, and experience.
- Edit `src/data/projects.ts` for project titles, contributions, technologies, and outcomes.
- Edit `src/components/sections/` for section copy and composition.
- Replace the two portrait variants in `public/images/` together; retain their square dimensions and update the source photo in `resources/` as needed.
- Replace `public/Girendra-Sinsinwar-Resume.pdf` when updating the downloadable resume. The verifier currently compares it with the original PDF in `resources/`; update both when publishing a new resume.
- Edit `public/og.svg` and regenerate `public/og.png` to update the share artwork.

Company work is attributed to PACE. Diagrams and project artwork are illustrative, not disclosures of confidential production architecture. Professional dates and metrics come from the supplied resume.

## Deployment

Netlify settings are included in `netlify.toml`: static output in `out/`, Node.js 22, and the Next.js server adapter disabled for this static export. During Netlify builds, the public site origin defaults to Netlify’s `URL` value unless `NEXT_PUBLIC_SITE_URL` is explicitly supplied.

Deploy `out/` to a static host using:

| Setting                  | Value                                          |
| ------------------------ | ---------------------------------------------- |
| Install command          | `npm ci`                                       |
| Build command            | `npm run build`                                |
| Publish directory        | `out`                                          |
| Build-time configuration | `NEXT_PUBLIC_SITE_URL` set to the final origin |

The live site is [girendra-sinsinwar.netlify.app](https://girendra-sinsinwar.netlify.app), with source at [girendra003/portfolio](https://github.com/girendra003/portfolio). Production `NEXT_PUBLIC_SITE_URL` is configured in Netlify.

The initial release was deployed with the Netlify CLI. Automatic deployments from GitHub are not configured. To publish an update after linking this checkout to the Netlify project:

```sh
NEXT_PUBLIC_SITE_URL=https://girendra-sinsinwar.netlify.app npm run build
npm run lint
npm run typecheck
python3 scripts/verify_export.py
npx --yes --package=netlify-cli netlify deploy --prod --dir out --no-build
```

A fresh checkout can be linked with `npx --yes --package=netlify-cli netlify link` after logging in. Alternatively, connect the GitHub repository in Netlify to enable automatic builds from `main`.

The current asset paths assume deployment at the domain root. A repository subpath such as `https://user.github.io/repository/` is **not configured**: configure Next.js `basePath` and adjust root-relative asset URLs before using that setup. Publishing source code to GitHub does not require deploying the website there.

## Repository hygiene

Include source, `package-lock.json`, documentation, public assets, and `.env.example`. Build output, dependencies, logs, and local environment files are excluded by `.gitignore`.

The downloadable resume is an unchanged copy of the supplied PDF and includes a phone number, although the page does not display it. Review that document before publishing a public repository.

## Validation status

Build, lint, TypeScript, static export, and local HTTP checks are recorded in [docs/QA.md](docs/QA.md). A complete desktop/mobile browser and accessibility sign-off remains outstanding because browser control has been unreliable. Lighthouse scores have not been measured; no performance score is claimed.

Before public launch, check the final deployed URL on desktop and mobile, keyboard navigation, resume download, reduced motion, WebGL fallback, browser console, and social previews.
