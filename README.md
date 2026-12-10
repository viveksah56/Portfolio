# Bibek Sah Portfolio

This Next.js portfolio presents professional experience, selected projects, and project case studies.

## Development

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). Run `npm run lint`, `npm run typecheck`, and `npm test` to check changes.

## Source layout

| Location | Responsibility |
| --- | --- |
| `src/app/` | Routes, metadata, sitemap, and the root layout |
| `src/components/sections/` | Homepage sections |
| `src/components/{projects,contact,experience}/` | Components grouped by feature |
| `src/components/{ui,theme,splash}/` | UI primitives, theme controls, and the intro screen |
| `src/content/` | Site copy, professional experience, and project content |
| `src/lib/` | Case-study lookup, SEO, and shared helpers |
| `src/styles/`, `public/` | Styles and public assets, including the résumé |
| `src/__tests__/` | Tests |
| `docs/archive/` | Earlier content drafts kept for reference |

Edit `src/content/site.ts` for contact details and site copy, and `src/content/experience.ts` for work history and education.

Add a project to `projectCatalog` in `src/content/projects.ts`. Give it a unique URL-safe `slug`. Set `featured` and use `index` to place it on the homepage. Projects with a case-study narrative also appear in the sitemap and get a detail page. Projects with a public `url` get a visit link. Keep a published project's slug stable when editing its title. The experience timeline uses `workTimelineProjects` in the same file.
