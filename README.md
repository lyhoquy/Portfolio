# Ly Ho · Frontend Developer

Kiandas is my personal brand. This English portfolio presents Table Desk, Traffic Navigation and Afterhours. Each case study starts with the user's problem and explains the decisions behind the interface.

## Run locally

Use Node.js 24 and pnpm. The pinned pnpm version is in `package.json`. From the folder containing that file, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). On Windows PowerShell, use `pnpm.cmd` in place of `pnpm` if PowerShell blocks the `.ps1` launcher. The app needs no credentials, database or external font service.

## Where to edit

| Change | Source |
| --- | --- |
| Name, brand, title, intro, contact links, skills, education, experience | [lib/profile.ts](lib/profile.ts) |
| Project order, titles, summaries, tools and case study sections | [lib/projects.ts](lib/projects.ts) |
| Homepage section order | [app/page.tsx](app/page.tsx) |
| Page title template, social metadata, icon and shared footer | [app/layout.tsx](app/layout.tsx) |
| Main navigation, hero, contact, About and Experience layouts | [components/](components/) |
| Card previews and shared case study blocks | [components/projects.tsx](components/projects.tsx) and [components/project-section.tsx](components/project-section.tsx) |
| Case study page and next-project navigation | [app/projects/[slug]/page.tsx](app/projects/%5Bslug%5D/page.tsx) |
| Colors, typography, spacing and breakpoints | [app/globals.css](app/globals.css) |
| Artwork, screenshots, icon sprite and local font | [public/assets/](public/assets/) |
| Interactive Table Desk demo with sample data | [public/controller.html](public/controller.html) |
| Map comparison labels, screenshots and captions | [components/map-comparison.tsx](components/map-comparison.tsx) |
| Resume | `public/Ly-Ho-Resume.pdf` (optional, ignored by Git) |
| Previous public addresses | [lib/legacy-links.json](lib/legacy-links.json) |

## How rendering works

Next.js App Router renders the homepage and the three project pages at build time. The homepage reads the `projects` array in order. For each entry, `generateStaticParams()` creates a URL such as `/projects/table-desk/`. The detail page finds that entry by `slug` and renders its sections in order.

Interactive React components handle the mobile menu, local clock, copy button and map comparison. The Table Desk demo is a self-contained HTML document inside a sandboxed iframe. It uses simulated device data.

## Common edits

- **Change the introduction.** Edit `profile.intro` and save. The homepage updates in the development server. The PDF is a separate file.
- **Add a resume locally.** Put a PDF at `public/Ly-Ho-Resume.pdf` before starting or building the app. The hero links to Experience when the file is absent. Git ignores local PDFs by default. A hosted build will serve the PDF if you include it in that build.
- **Reorder projects.** Move complete objects in `projects`. The card order and next-project links follow the array.
- **Add a project.** Duplicate an entry with a similar layout, use a unique lowercase slug and replace all content. Use `narrative` for paragraphs and `image` for screenshots. The `prototype` and `compare` blocks are specific to Table Desk and Traffic Navigation. A new preview layout needs a matching `preview` type and a rendering case in `components/projects.tsx`.
- **Rename a URL.** Update its slug and add the previous address to `lib/legacy-links.json`. Point aliases directly at their final destinations. Check previously shared URLs before publishing.
- **Replace an image.** Put the new WebP in `public/assets/`, update the filename, width, height and alternative text, then open the page on a narrow screen. Keep the font license with the font files.

## Check and publish

```sh
pnpm lint
pnpm typecheck
pnpm build
```

For Next.js hosting, including Vercel, use the default build. Run `pnpm start` after that build to preview it locally.

For a static host, use

```sh
pnpm build:static
pnpm test:export
```

The static build runs Next.js and generates compatibility links in `out/`. Serve that folder at the domain root with directory indexes enabled. The export tests check identity, case study routes, the resume, redirects and local asset references. Manually check the mobile menu, Table Desk controls and map toggle before publishing.

Edit the source files above. The next build replaces `.next/` and `out/`. Keep generated output, local dependencies and secrets out of Git.
