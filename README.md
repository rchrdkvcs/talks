# Talks

Personal Slidev talk manager.

## Structure

```text
talks/{talk-slug}/
  README.md
  package.json
  slides.md
  global-bottom.vue
  components/
  public/
shared/
  components/
  style.css
scripts/
```

Each talk is a standalone Slidev presentation. The talk slug is the source of truth for the folder name and public build path.

## Commands

```bash
npm install
npm run talks
npm run validate
npm run sync
npm run dev -- example-talk --no-open
npm run build -- example-talk
npm run build
npm run export -- example-talk
npm run publish
npm run new -- my-talk-slug --title "My Talk" --event "My Event" --date 2026-11-06 --lang fr --template conference
```

## Conventions

- Talk metadata lives in the frontmatter of `slides.md`.
- Required metadata: `title`, `slug`, `date`, `lang`, `description`, and `status`.
- Supported statuses: `draft`, `ready`, and `archived`.
- Generated catalog files live in `docs/catalog/`.
- `package.json` inside a talk stays focused on technical scripts.
- Shared identity and layouts live in `shared`.
- Default motion lives in `shared` and applies to every talk through `global-bottom.vue` (`SharedMotion`): click reveals rise in, icons pop in, `.grow-x` / `.grow-y` bars and `.stamp-in` are opt-in classes, and `<div data-scramble="first|second" />` cycles texts with a decrypting effect. It is disabled in export and with `prefers-reduced-motion`.
- Talk-specific components and media stay inside their talk folder.
- Public paths are derived as `/{talk-slug}/`.
- PDF artifacts are exported to `dist/artifacts/{talk-slug}.pdf`.

## PDF downloads and deployment

`npm run build` generates the homepage, slides, and a PDF for every ready talk.
`npm run build -- <slug>` builds the slides and PDF for one talk; `npm run publish`
is an alias for the full build. Deploy the complete `dist/` directory, including
`dist/artifacts/` and `dist/staticwebapp.config.json`.

Pushes to `main` deploy to Azure Static Web Apps through the default workflow
(`.github/workflows/azure-static-web-apps-*.yml`): its builder runs `npm install`
and `npm run build`, then publishes `dist/`. Pull requests get a preview
environment, removed when the pull request closes. The build writes
`staticwebapp.config.json` so deep links such as `/fyc/3` serve the talk's
`index.html`, while its built files are served as they are.

The homepage PDF button downloads the generated file directly. PDFs use Slidev's
per-slide export to preserve backgrounds, with one page per slide and click
reveals expanded (without separate pages for each animation).

PDF export requires Playwright Chromium. `npm run build` first runs
`playwright install --with-deps chromium`, which also installs the browser system
libraries missing from the Azure build image.
An export failure fails the build so a deployment cannot silently ship missing PDFs.
