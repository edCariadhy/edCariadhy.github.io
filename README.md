# edCariadhy.github.io

Personal solo-authored engineering journal built with Astro 5.

## Local Workflow

```bash
pnpm install
pnpm dev      # previews both published posts and draft: true entries
pnpm build    # builds static site to ./dist (excludes draft: true)
```

## Writing & Sketches

1. Copy `src/content/journal/_template.md` to `src/content/journal/<slug>.md`.
2. Keep `draft: true` while drafting and iterating locally.
3. Copy approved paper notebook photos or S22 Ultra sketches from `~/inbox/sketches/` into `src/assets/sketches/` before referencing them with relative Markdown paths (`../../assets/sketches/<file>.png`).
4. Set `draft: false` when ready to publish.
