# lmedmo.com

The personal portfolio and interactive résumé of Logan Edmondson, designed and built by hand with SvelteKit.

**Live site:** [lmedmo.com](https://lmedmo.com)

![The lmedmo.com home page in light mode: frosted titlebar with page and contact links, the resume section sidebar, a green page header reading "Developed by lmedmo", and a code-editor style overview of basic.json](docs/screenshot-home.png)

---

## Overview

### What it is

lmedmo.com is a portfolio site that presents everything on a traditional résumé (skills, career history, education, certifications, projects and references) along with material a PDF can't hold: project screenshots, downloadable certificates, transcripts and recommendation letters, and a tagged view of the technologies behind each skill and project.

The site was first built without AI-generated code, website builders (Wix, Squarespace, WordPress) or pre-built UI libraries (Bootstrap, Tailwind), as a real-world demonstration of web development skills. Since deployment, AI-assisted engineering has been used to speed up refinements and new features.

### Features

- **Interactive résumé:** six résumé pages (Skills, Career, Education, Certificates, Projects, References), each with its own accent color, gradient header and tile pattern.
- **Light and dark themes:** follows the operating system's color scheme by default. A theme picked in the titlebar is saved in `localStorage` and used on later visits.
- **Responsive layouts:** separate desktop and mobile interfaces, switching at 720px. Desktop has a frosted-glass titlebar and a floating sidebar. Mobile has a compact titlebar and a bottom action bar.
- **Downloadable documents:** the résumé in three lengths, certificates, credit reports, the academic transcript and recommendation letters, each behind a styled download button.
- **Project screenshots:** framed image cards that open a full-screen, blurred-backdrop preview on click or tap.
- **Technology tags:** about 140 topic tags (languages, frameworks, databases, cloud, AI and security tools), each with its own icon.
- **Code-editor home page:** the overview is shown as a mock code editor, with file tabs, a path bar, line numbers and syntax-colored fields.

### How it was built

Every screen and component was designed in **Figma** first, then built as a hand-written **Svelte 5** component with its own scoped CSS. There's no CSS framework or component library. The app runs on **SvelteKit 3** with **TypeScript** and **Vite**. It's compiled to a static single-page app and hosted on **Cloudflare Pages**. Development uses **Bun** for package management and scripts. All fonts and the ~690 SVG icons are self-hosted, so the site makes no third-party requests at runtime.

| Area | Technology |
|---|---|
| Framework | SvelteKit 3, Svelte 5 (runes mode) |
| Language | TypeScript 6 (strict) |
| Build tool | Vite 8 |
| Hosting | Cloudflare Pages (`@sveltejs/adapter-static`) |
| Runtime and package manager | Bun |
| Design | Figma |
| Fonts | Be Vietnam Pro, Mulish, Aleo, Geist Pixel, Red Hat Mono and Sono (self-hosted variable fonts) |

---

## Architecture

### Project structure

```
lmedmo-site/
├── src/
│   ├── routes/                 # Pages (file-based routing)
│   │   ├── +layout.ts          # ssr = false: client-rendered SPA
│   │   ├── +layout.svelte      # App shell: titlebar, sidebar, mobile action bar, background
│   │   ├── +page.svelte        # Home
│   │   └── resume/             # skills, career, education, certifications, projects, references
│   └── lib/
│       ├── ui/                 # App shell and navigation
│       ├── components/         # Reusable building blocks for page content
│       ├── config/             # App state, page configs, theme, typography, icons, topics, documents
│       └── data/               # Résumé content as typed TypeScript records
├── static/                     # Fonts, icons, tiles, images and downloadable files
├── scripts/ship.ts             # Versioned commit-and-push command
├── .githooks/pre-push          # Warns when a push skips the version bump
└── vite.config.ts              # SvelteKit plugin and adapter config
```

Modules are imported through package-style aliases defined in `package.json` (`#lib/ui`, `#lib/components`, `#lib/config`, `#lib/data`). Each folder re-exports its contents from an `index.ts`, so a page can pull everything it needs from a few short imports.

### Layers

The code is split into four layers. Each layer depends only on the layers below it.

**1. Data (`src/lib/data`)**
Résumé content lives in typed TypeScript records, one module per résumé section: `basic`, `career`, `certs`, `education`, `projects`, `references` and `skills`. Skills are grouped into skillsets (software development, AI engineering, systems administration, network administration, information security, database administration, design and business). Each record carries metadata: an icon key, topic keys for its technology tags, links, a visibility flag and file attachments. Markdown drafts of each section sit next to the records as the source text.

**2. Config (`src/lib/config`)**
App-wide settings and lookups:
- `app.svelte.ts`: `AppConfig` (content max width, desktop breakpoint, pages and fonts) and the reactive `AppState` (current page and theme), including theme persistence.
- `pages/`: one config per page, with its route, name, icon set, accent colors, header gradient and tile image. Pages are linked by parent IDs, which drive the titlebar and sidebar navigation.
- `icons/`: about 690 icon definitions in five sets (`tech`, `custom`, `common`, `ui` and `about`), each pointing to an SVG in `static/icons/`.
- `topics.svelte.ts`: the `ALL_TOPICS` table, which maps topic keys to display names and icons, plus `findtopic()` with a default-icon fallback.
- `typography/`, `colors.svelte.ts` and `docs.svelte.ts`: font definitions and text levels, theme color helpers, and the map of downloadable documents.

**3. Components (`src/lib/components`)**
Presentational building blocks that pages put together:
- `blocks/`: text, key–value pairs, bullet text, quotes, topic tags, icon blocks, image cards, dividers, and the header and heading families (`DesktopHeader`, `MobileHeader`, `CenterHeader`, `H1`–`H3` and `MH1`–`MH3`).
- `constructs/`: larger containers, namely `Section`, `InfoCard`, `NestedInfoCard`, `AsideBlock`, `InfoClusterBlock` and the dashed-outline `DashLineBox` family.
- `buttons/`: `IconTxtBtn` (main text, subtext and a hover fill in the page's accent color), `IconButton` and `TxtButton`.
- `mocks/code-editor/`: the home page's code editor (file tab bar, path bar, line numbers, brackets, fields and values).
- `symbols/`: arrows, bullets, quotation marks and button icons, drawn as Svelte SVG components so they can take the theme and accent colors.

**4. UI shell and routes (`src/lib/ui`, `src/routes`)**
`+layout.svelte` renders the shell around every page:
- **Titlebar:** app icon, page navigation, theme drawer and contact links, with a gradient fill that blends into the page while scrolling.
- **SidebarMenu:** résumé section shortcuts, floating over the content on desktop.
- **MobileActionBar:** navigation and theme controls at the bottom of the screen on phones.

Each route wraps its content in a **Viewpane**, which draws the page gradient, tile pattern and theme overlay, and passes it header and body snippets. Pages call `setPage()` on load, so the shell knows which page is active, which sidebar options to show and which accent color to use. **SectionTabs** handle in-page navigation on pages with several sections, such as Skills.

### Rendering, theming and responsiveness

- **Client-side SPA:** `ssr = false`, and the static adapter writes a `fallback: 'index.html'`, so Cloudflare Pages serves one entry point and SvelteKit handles routing in the browser.
- **Reactive state:** Svelte 5 runes (`$state`, `$derived` and `$props`) are used throughout. `AppState` is a module-level `$state` object, so changing the theme or page updates every component that reads it, with no store library needed.
- **Theming:** components read `AppState.theme` and switch between light and dark styles with scoped CSS classes. The page declares its own `color-scheme` and opts out of browser-forced dark modes (such as Dark Reader), so only the site's own themes apply.
- **Responsive design:** a single breakpoint (`AppConfig.desktopminwidth`, 720px) switches between the desktop and mobile versions of the shell and headings. Layouts use flexbox throughout, and content is capped at 1300px wide.
- **Assets:** files in `static/` are referenced through SvelteKit's `asset()` helper, so paths stay correct however the site is deployed.

### Build, deploy and release

| Command | Purpose |
|---|---|
| `bun install` | Install dependencies and set up the git hooks |
| `bun run dev` | Start the Vite dev server |
| `bun run build` | Build the static site into `build/` |
| `bun run preview` | Preview the production build locally |
| `bun run check` | Type-check the app with `svelte-check` |
| `bun run check:scripts` | Type-check the Bun scripts in `scripts/` |
| `bun run ship` | Bump the version, commit and push |

Releases go through `bun run ship`. It asks whether the update is major, minor or a patch, bumps the version in `package.json`, and commits all changes as `vX.Y.Z → <summary>` before pushing. A pre-push hook warns about pushes that skip this step. Cloudflare Pages builds and deploys each push to `main`.
