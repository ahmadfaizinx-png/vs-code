import './globals.css'
import React from 'react'

export const metadata = {
  title: 'Web Karya KIR',
  description: 'Untuk melihat ataupun memposting karya KIR'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <div className="max-w-3xl mx-auto p-4">{children}</div>
      </body>
    </html>
  )
}
