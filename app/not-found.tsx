import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="reveal reveal-1">
      <h1 className="page-heading">404</h1>
      <p className="page-lead">This page does not exist.</p>
      <p style={{ marginTop: 22 }}>
        Return to{' '}
        <Link href="/" className="inline-link">
          about
        </Link>{' '}
        or browse{' '}
        <Link href="/blog" className="inline-link">
          writing
        </Link>
        .
      </p>
    </div>
  )
}
