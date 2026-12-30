'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const current =
      document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
    setTheme(current)
    setMounted(true)

    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === 'd' &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target as HTMLElement | null)?.isContentEditable
      ) {
        setTheme((prev) => {
          const next: Theme = prev === 'light' ? 'dark' : 'light'
          document.documentElement.setAttribute('data-theme', next)
          try {
            localStorage.setItem('seanyang-theme', next)
          } catch {
            // ignore storage errors
          }
          return next
        })
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('seanyang-theme', next)
    } catch {
      // ignore storage errors
    }
  }

  return (
    <button
      id="theme-toggle-btn"
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={
        mounted
          ? `Switch to ${theme === 'light' ? 'dark ink' : 'warm paper'} mode (shortcut: D)`
          : 'Toggle theme'
      }
      title="Toggle light / dark (press D)"
    >
      <span className="theme-dot" aria-hidden="true" />
      <span>{mounted ? (theme === 'light' ? 'dark' : 'light') : 'dark'}</span>
    </button>
  )
}
