import Link from 'next/link'
import FieldRibbon from '@/components/FieldRibbon'
import { getSortedPostsData } from '@/lib/posts'
import { projects } from '@/lib/projects'
import { siteConfig } from '@/lib/site-config'

export default function HomePage() {
  const posts = getSortedPostsData()
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <div>
      <section className="margin-section first-band reveal reveal-1" aria-label="About">
        <div className="margin-rail">
          <p className="rail-kicker">
            <span className="rail-index">01</span>
            <span>about</span>
          </p>
        </div>

        <div className="margin-content">
          <header className="hero-top">
            <div className="avatar-frame">
              <img
                src="/images/profile.jpg"
                alt={siteConfig.name}
                width={48}
                height={48}
                className="avatar-img"
              />
            </div>
            <div>
              <h1 className="hero-title">
                {siteConfig.name}
                <span className="hero-cjk">{siteConfig.cjkName}</span>
              </h1>
              <p className="hero-sub">proof kernels · systems · scientific tools · odd hacks</p>
            </div>
          </header>

          <div className="prose-intro">
            <p>
              I build things from scratch to understand how they really work — usually
              somewhere between formal verification, low-level performance, and playful
              interactive tools. Computer Science alum from the University of Maryland.
            </p>
            <p>
              Recently I&apos;ve been writing a zero-dependency Lean 4 kernel checker in Rust (
              <a
                href="https://github.com/seanyang0813/hyperlean"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                hyperlean
              </a>
              ), sending compression and memory-planning patches upstream to{' '}
              <a
                href="https://github.com/meta/zstd/pull/5195"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                zstd
              </a>{' '}
              and{' '}
              <a
                href="https://github.com/pytorch/executorch/pull/22508"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                ExecuTorch
              </a>
              , and shipping browser-only scientific &amp; history tools like{' '}
              <a
                href="https://seanyang0813.github.io/vcffig/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                vcffig
              </a>{' '}
              and{' '}
              <a
                href="https://seanyang0813.github.io/zhou-chronos/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                zhou-chronos
              </a>
              . On the lighter side, I also make strategy sims, audio entropy toys, and
              tools that format source code into arbitrary silhouettes.
            </p>
            <p>
              Browse the full{' '}
              <Link href="/projects" className="inline-link">
                project index
              </Link>
              , read my{' '}
              <Link href="/blog" className="inline-link">
                writing
              </Link>
              , or follow along on{' '}
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                GitHub
              </a>
              .
            </p>
          </div>

          <FieldRibbon />
        </div>
      </section>

      <section
        className="margin-section reveal reveal-2"
        aria-labelledby="selected-heading"
      >
        <div className="margin-rail">
          <h2 id="selected-heading" className="rail-kicker">
            <span className="rail-index">02</span>
            <span>hacking on</span>
          </h2>
          <Link href="/projects" className="rail-action">
            all {projects.length} →
          </Link>
        </div>

        <div className="margin-content">
          <ul className="entry-list">
            {featuredProjects.map((project) => {
              const hasLive = project.links.some((link) => link.live)
              return (
                <li key={project.slug} className="entry-card">
                  <div className="entry-head">
                    <div className="entry-name-row">
                      <h3 className="entry-name">{project.name}</h3>
                      {hasLive && (
                        <span className="live-badge">
                          <span className="live-dot" aria-hidden="true" />
                          live
                        </span>
                      )}
                    </div>
                    <div className="entry-links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="entry-link"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                  <p className="entry-tagline">{project.tagline}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section
        className="margin-section reveal reveal-3"
        aria-labelledby="writing-heading"
      >
        <div className="margin-rail">
          <h2 id="writing-heading" className="rail-kicker">
            <span className="rail-index">03</span>
            <span>writing</span>
          </h2>
          <Link href="/blog" className="rail-action">
            all posts →
          </Link>
        </div>

        <div className="margin-content">
          <ul className="post-ledger">
            {posts.map((post) => (
              <li key={post.id} className="post-ledger-item">
                <Link href={`/posts/${post.id}`} className="post-ledger-link">
                  <div className="post-ledger-main">
                    <span className="post-ledger-title">
                      {post.title}
                      <span className="post-ledger-arrow" aria-hidden="true">
                        →
                      </span>
                    </span>
                    <p className="post-ledger-summary">{post.summary}</p>
                  </div>
                  <time dateTime={post.date} className="post-ledger-date">
                    {post.formattedDate}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
