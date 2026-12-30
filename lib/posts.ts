import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeKatex from 'rehype-katex'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeStringify from 'rehype-stringify'

const postsDirectory = path.join(process.cwd(), 'posts')

export interface PostMeta {
  id: string
  title: string
  date: string
  formattedDate: string
  displayDate: string
  summary: string
  tags: string[]
  readingTime: string
  draft: boolean
}

export interface PostData extends PostMeta {
  contentHtml: string
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim()
  }
  return '1970-01-01'
}

function formatDotDate(dateStr: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr)
  if (!match) return dateStr
  return `${match[1]}.${match[2]}.${match[3]}`
}

function formatLongDate(dateStr: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr)
  if (!match) return dateStr
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function estimateReadingTime(markdown: string): string {
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[^\w\s\u4e00-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  const minutes = Math.max(1, Math.round(words / 220))
  return `${minutes} min read`
}

function extractSummary(markdown: string): string {
  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^#+\s+.*$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>#]/g, '')
    .trim()
  const firstPara = cleaned.split(/\n\s*\n/)[0]?.replace(/\s+/g, ' ').trim() ?? ''
  if (firstPara.length <= 150) return firstPara
  return `${firstPara.slice(0, 147).trimEnd()}…`
}

function listPostFiles(): string[] {
  if (!fs.existsSync(postsDirectory)) return []
  return fs
    .readdirSync(postsDirectory)
    .filter((name) => (name.endsWith('.md') || name.endsWith('.mdx')) && !name.startsWith('_'))
}

export function getSortedPostsData(): PostMeta[] {
  const fileNames = listPostFiles()

  const allPosts = fileNames
    .map((fileName): PostMeta => {
      const id = fileName.replace(/\.mdx?$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const fileContents = fs.readFileSync(fullPath, 'utf8')
      const { data, content } = matter(fileContents)

      const date = normalizeDate(data.date)
      const title = typeof data.title === 'string' ? data.title : id
      const summary =
        typeof data.summary === 'string' && data.summary.trim().length > 0
          ? data.summary.trim()
          : extractSummary(content)
      const tags = Array.isArray(data.tags)
        ? data.tags.filter((t): t is string => typeof t === 'string')
        : []
      const draft = Boolean(data.draft)

      return {
        id,
        title,
        date,
        formattedDate: formatDotDate(date),
        displayDate: formatLongDate(date),
        summary,
        tags,
        readingTime: estimateReadingTime(content),
        draft,
      }
    })
    .filter((post) => !post.draft)

  return allPosts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
}

export function getAllPostIds(): string[] {
  return getSortedPostsData().map((post) => post.id)
}

export async function getPostData(id: string): Promise<PostData | null> {
  const mdPath = path.join(postsDirectory, `${id}.md`)
  const mdxPath = path.join(postsDirectory, `${id}.mdx`)
  const fullPath = fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null

  if (!fullPath) return null

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  const processedContent = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: 'append',
      properties: {
        className: ['heading-anchor'],
        ariaLabel: 'Link to section',
      },
      content: {
        type: 'text',
        value: '#',
      },
    })
    .use(rehypeKatex)
    .use(rehypePrettyCode, {
      keepBackground: false,
      theme: {
        light: 'github-light',
        dark: 'github-dark-high-contrast',
      },
      defaultLang: 'text',
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(content)

  const date = normalizeDate(data.date)
  const title = typeof data.title === 'string' ? data.title : id
  const summary =
    typeof data.summary === 'string' && data.summary.trim().length > 0
      ? data.summary.trim()
      : extractSummary(content)
  const tags = Array.isArray(data.tags)
    ? data.tags.filter((t): t is string => typeof t === 'string')
    : []

  return {
    id,
    title,
    date,
    formattedDate: formatDotDate(date),
    displayDate: formatLongDate(date),
    summary,
    tags,
    readingTime: estimateReadingTime(content),
    draft: Boolean(data.draft),
    contentHtml: processedContent.toString(),
  }
}
