import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'WALF Image Generator',
  description: 'Generate images from text descriptions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
