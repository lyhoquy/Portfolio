# Kiandas · Hồ Quý Ly

An English portfolio for frontend development and UI/UX design. The homepage features Bàn Máy, Traffic Navigation and Afterhours. Each case study explains the problem, the constraints and the interface decisions behind the solution.

## Local development

Use Node.js 24 and the pnpm version pinned in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Visit [localhost:3000](http://localhost:3000). No database, API key or external font service is required.

## Content and structure

- Edit the profile, project order and case study sections in `lib/portfolio-data.ts`. Archived projects retain their existing URLs.
- The App Router renders the homepage and each project at build time. The interactive menu, clock, map comparison and copy button use React client components.
- `app/globals.css` contains the visual theme and responsive artwork. Tailwind CSS handles project grids and layout utilities.
- `public/controller.html` is an isolated, interactive Bàn Máy demo with sample data. It never connects to a PC or a personal calendar.
- Replace the English PDF in `public/` when updating the resume. The Plus Jakarta Sans license is in `public/assets/`.

## Verification and deployment

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

The standard build supports Next.js hosting, including Vercel. For a static host, set `STATIC_EXPORT=1` during the build and serve the contents of `out/` from the domain root with directory index support.

```sh
STATIC_EXPORT=1 pnpm build
pnpm test:export
```

The export checks cover project links, previous URLs, local assets, anchors and the resume. Test the mobile menu, map toggle and embedded prototype in a browser before publishing.
