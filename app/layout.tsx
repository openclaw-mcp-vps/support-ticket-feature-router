import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Support Ticket Feature Router',
  description: 'Route support tickets to feature request boards automatically using AI.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="242e8488-00c0-44db-ae79-a16b45a9f041"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
