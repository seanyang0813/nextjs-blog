'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'
import { siteConfig } from '@/lib/site-config'

const NAV_ITEMS = [
  { label: 'About', href: '/' },
  { label: 'Writing', href: '/blog' },
  { label: 'Projects', href: '/projects' },
]

export default function SiteHeader() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href === '/blog') return pathname.startsWith('/blog') || pathname.startsWith('/posts')
    return pathname.startsWith(href)
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="site-brand" aria-label={`${siteConfig.name} home`}>
          <span className="brand-name">{siteConfig.name}</span>
          <span className="brand-seal" aria-hidden="true">
            啸
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link${active ? ' active' : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
          <span className="nav-sep" aria-hidden="true" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
