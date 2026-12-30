import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPostIds, getPostData, getSortedPostsData } from '@/lib/posts'

export const dynamicParams = false

export function generateStaticParams() {
  return getAllPostIds().map((id) => ({ id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const post = await getPostData(id)
  if (!post || post.draft) return { title: 'Post not found' }

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const post = await getPostData(id)

  if (!post || post.draft) {
    notFound()
  }

  const allPosts = getSortedPostsData()
  const currentIndex = allPosts.findIndex((item) => item.id === id)
  const newerPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null
  const olderPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null

  return (
    <article className="article-container">
      <Link href="/blog" className="article-back reveal reveal-1">
        ← writing
      </Link>

      <header className="article-header reveal reveal-1">
        <h1 className="article-title">{post.title}</h1>
        <div className="article-meta">
          <time dateTime={post.date}>{post.displayDate}</time>
          <span className="meta-sep" aria-hidden="true">
            ·
          </span>
          <span>{post.readingTime}</span>
          {post.tags.length > 0 && (
            <>
              <span className="meta-sep" aria-hidden="true">
                ·
              </span>
              <span>{post.tags.join(', ')}</span>
            </>
          )}
        </div>
      </header>

      <div
        className="article-prose reveal reveal-2"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      <div className="qed-mark reveal reveal-2" aria-hidden="true">
        ∎
      </div>

      {(newerPost || olderPost) && (
        <nav className="article-pager reveal reveal-3" aria-label="Adjacent posts">
          <div className="pager-slot">
            {newerPost && (
              <Link href={`/posts/${newerPost.id}`} className="pager-link">
                <span className="pager-label">← newer</span>
                <span className="pager-title">{newerPost.title}</span>
              </Link>
            )}
          </div>
          <div className="pager-slot pager-slot-right">
            {olderPost && (
              <Link href={`/posts/${olderPost.id}`} className="pager-link">
                <span className="pager-label">older →</span>
                <span className="pager-title">{olderPost.title}</span>
              </Link>
            )}
          </div>
        </nav>
      )}
    </article>
  )
}
