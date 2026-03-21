import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Word Monster - WPM Test',
  description: 'Test your typing speed with tech terminology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}