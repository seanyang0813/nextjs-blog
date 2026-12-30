#!/usr/bin/env node
import fs from 'fs'
import path from 'path'

const titleArg = process.argv.slice(2).join(' ').trim()

if (!titleArg) {
  console.error('Usage: npm run new-post -- "Your Post Title"')
  process.exit(1)
}

const slug = titleArg
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-')

if (!slug) {
  console.error('Could not derive a valid filename slug from title.')
  process.exit(1)
}

const today = new Date().toISOString().slice(0, 10)
const targetPath = path.join(process.cwd(), 'posts', `${slug}.md`)

if (fs.existsSync(targetPath)) {
  console.error(`Post already exists: ${targetPath}`)
  process.exit(1)
}

const template = `---
title: "${titleArg.replace(/"/g, '\\"')}"
date: "${today}"
summary: ""
tags: []
draft: false
---

Start writing here. Inline math like $E = mc^2$, display equations (\`$$\`), tables, and syntax-highlighted code blocks work out of the box.
`

fs.writeFileSync(targetPath, template, 'utf8')
console.log(`Created ${path.relative(process.cwd(), targetPath)}`)
