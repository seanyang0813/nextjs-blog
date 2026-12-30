# seanyang.dev

Minimalist personal site and blog for Sean Yang (`杨天啸` / `seanyang0813`), built with Next.js App Router and Vanilla CSS.

- **Original monograph design**: Warm archival vellum light theme by default, instant matte-obsidian dark toggle in the header (or press `D`), Swiss two-column margin layout, personal cinnabar chop seal (`啸`), interactive `FieldRibbon` motif, and `∎` end-of-essay mark.
- **Writing pipeline**: Drop `.md` files into `posts/` with YAML frontmatter. Supports GitHub Flavored Markdown, syntax-highlighted code blocks (Shiki dual-theme), KaTeX math (`$...$` and `$$...$$`), reading time, and automatic `/rss.xml` + `/sitemap.xml`.

## Writing a new blog post

```bash
npm run new-post -- "Your Post Title"
```

This creates `posts/your-post-title.md` with today's date and frontmatter. Set `draft: true` while drafting to keep a post out of the public index.

## Updating bio or projects

- Site metadata & links: `lib/site-config.ts`
- Projects, open-source PRs, and odd experiments: `lib/projects.ts`
- About page copy & interactive ribbon modes: `app/page.tsx`, `components/FieldRibbon.tsx`

## Local development

```bash
npm install
npm run dev
```

Build & type check:

```bash
npm run typecheck
npm run build
```