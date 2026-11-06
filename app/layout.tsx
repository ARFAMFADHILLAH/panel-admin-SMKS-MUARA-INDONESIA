import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Admin Dashboard - SMKS Muara Indonesia Jakarta',
  description: 'Panel Admin Manajemen Website SMKS Muara Indonesia Jakarta',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="bg-slate-50 min-h-screen text-slate-900 antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
