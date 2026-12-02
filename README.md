# sarveshk.dev

Personal website of Sarvesh Karandikar — Senior Software Engineer at Cisco,
building infrastructure for AI agents. Built with [Astro](https://astro.build)
and the [Astrofy](https://github.com/manuelernestog/astrofy) template, hosted
on GitHub Pages at https://sarveshk.dev.

## Structure — one repo, one source of truth

```
src/data/content.ts      # ALL site content: profile, experience, work
                         # case studies, projects, education, skills.
                         # Every page reads from here; nothing is
                         # duplicated in HTML.
src/pages/index.astro    # Home: hero, experience timeline, work, projects,
                         # principles, contact
src/pages/work/          # /work + 3 case studies: AI Canvas,
                         # Nexus Dashboard, Cloud APIC
src/pages/projects.astro # /projects: 1DotDev + AI Systems Radar, full stories
src/pages/cv.astro       # /cv: full résumé rendered from content.ts
public/resume/sarvesh-karandikar.pdf   # the one-page résumé PDF (same file
                         # the old site served; regenerate it when the
                         # résumé content changes)
public/CNAME             # sarveshk.dev
.github/workflows/deploy.yml  # build → GitHub Pages on push to main
```

There is no blog, store, or services section — the old site had none, and
the template's demo posts/items were removed rather than left as placeholders.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/ (not committed)
npm run preview  # serve the production build locally
```

## Deployment

Push to `main` in the `sarvesh1karandikar.github.io` repo. GitHub Actions
builds the site and deploys it to GitHub Pages. In the repo, Settings →
Pages → Source must be **GitHub Actions**, with the custom domain
`sarveshk.dev` and Enforce HTTPS on. DNS is not part of this repo.

## Content provenance

Ported from the two old repos (backed up before teardown):
- `sarveshk-dev/src/content.ts` — experience, projects, education, skills
- `sarveshk-landing/work/*/index.html` — case-study narrative
- `sarveshk-landing/projects/index.html` — project detail and limits
- `sarveshk-landing/resume/sarvesh-karandikar.pdf` — résumé PDF (identical file)

No new career facts were invented. The old site's interactive 1DotDev
note demo and the Radar sample-edition viewer were not ported: they were
page-specific JavaScript demos, and the project pages now link to the
source repos instead.
