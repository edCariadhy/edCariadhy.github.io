# edCariadhy.github.io

Personal solo-authored engineering journal built with Astro 5.

## Local Workflow

```bash
pnpm install
pnpm dev      # previews both published posts and draft: true entries
pnpm build    # builds static site to ./dist (excludes draft: true)
```

## Writing & Captures

1. Copy `src/content/journal/_template.md` to `src/content/journal/<slug>.md`.
2. Optionally set `series: <lowercase-kebab-slug>` in frontmatter to group related posts under `/series/<slug>/` dynamically.
3. Keep `draft: true` while drafting and iterating locally.
4. Copy approved paper notebook photos or S22 Ultra sketches from `~/inbox/capture/` into `src/assets/sketches/` before referencing them with relative Markdown paths (`../../assets/sketches/<file>.png`).
5. Set `draft: false` when ready to publish.
