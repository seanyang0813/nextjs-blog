import type { Metadata } from 'next'
import '@fontsource-variable/inter'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource-variable/jetbrains-mono'
import 'katex/dist/katex.min.css'
import './globals.css'
import SiteHeader from '@/components/SiteHeader'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.title}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.title,
    type: 'website',
  },
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
}

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('seanyang-theme');
    var theme = stored === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <SiteHeader />
        <div className="site-frame">
          <main>{children}</main>
          <footer className="site-footer">
            <div className="footer-links">
              <a href={siteConfig.github} target="_blank" rel="noopener noreferrer">
                github
              </a>
              <a href="/rss.xml">rss</a>
              <span className="footer-hint">press D for theme</span>
            </div>
            <span>
              © {new Date().getFullYear()} {siteConfig.name}
            </span>
          </footer>
        </div>
      </body>
    </html>
  )
}
