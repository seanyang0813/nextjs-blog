import type { Metadata } from 'next'
import Link from 'next/link'
import { getSortedPostsData } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Writing',
  description: 'Notes, essays, and engineering logs by Sean Yang.',
}

export default function BlogPage() {
  const posts = getSortedPostsData()

  return (
    <div>
      <header className="reveal reveal-1">
        <h1 className="page-heading">Writing</h1>
        <p className="page-lead">
          Field notes on proof checkers, low-level systems, weird side projects, and
          learning in public.
        </p>
      </header>

      <section className="reveal reveal-2" aria-label="Blog posts">
        <ul className="blog-ledger">
          {posts.map((post) => (
            <li key={post.id} className="blog-ledger-item">
              <Link href={`/posts/${post.id}`} className="blog-ledger-link">
                <div className="blog-ledger-meta">
                  <time dateTime={post.date}>{post.formattedDate}</time>
                  <span className="blog-ledger-read">{post.readingTime}</span>
                </div>
                <div className="post-ledger-main">
                  <span className="post-ledger-title">
                    {post.title}
                    <span className="post-ledger-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                  <p className="post-ledger-summary">{post.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="writing-hint">
          Subscribe via{' '}
          <a href="/rss.xml" className="inline-link">
            RSS
          </a>{' '}
          for new essays as they land.
        </p>
      </section>
    </div>
  )
}
