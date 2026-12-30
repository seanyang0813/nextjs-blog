export const dynamic = 'force-static'

const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="6" fill="#faf9f6"/>
  <rect x="4" y="4" width="24" height="24" rx="3" fill="none" stroke="#b8432e" stroke-width="1.75"/>
  <text x="16" y="21.5" text-anchor="middle" fill="#b8432e" font-family="Georgia, serif" font-size="15">啸</text>
</svg>`

export function GET() {
  return new Response(svgIcon, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=86400',
    },
  })
}
