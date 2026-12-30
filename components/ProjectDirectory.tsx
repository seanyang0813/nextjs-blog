'use client'

import { useState } from 'react'
import {
  CATEGORY_LABELS,
  type ProjectCategory,
  type ProjectItem,
} from '@/lib/projects'

const FILTER_ORDER: Array<'all' | ProjectCategory> = [
  'all',
  'verification',
  'systems',
  'tools',
  'experiments',
  'archive',
]

export default function ProjectDirectory({ items }: { items: ProjectItem[] }) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all')

  const visible =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory)

  const countFor = (cat: 'all' | ProjectCategory) =>
    cat === 'all' ? items.length : items.filter((item) => item.category === cat).length

  return (
    <div>
      <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
        {FILTER_ORDER.map((cat) => {
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              id={`filter-${cat}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn${isActive ? ' active' : ''}`}
            >
              {CATEGORY_LABELS[cat]}
              <span className="filter-count">{countFor(cat)}</span>
            </button>
          )
        })}
      </div>

      <ul className="directory-list">
        {visible.map((project) => {
          const hasLive = project.links.some((link) => link.live)
          return (
            <li key={project.slug} className="directory-item">
              <div className="directory-coord">
                <span>{project.year}</span>
                <span className="directory-domain">{project.domain}</span>
              </div>

              <div>
                <div className="entry-head">
                  <div className="entry-name-row">
                    <h2 className="entry-name">{project.name}</h2>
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
                <p className="entry-detail">{project.description}</p>
                <div className="entry-meta-row" aria-label="Technologies">
                  {project.stack.map((tech) => (
                    <span key={tech} className="meta-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
