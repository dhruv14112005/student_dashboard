import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import MobileNav from '@/components/MobileNav'

export const metadata: Metadata = {
  title: 'Student Dashboard',
  description: 'Your personal learning space',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="desktop-layout">
          <Sidebar />
          <main style={{ flex: 1, overflow: 'auto', paddingBottom: '2rem' }}>
            {children}
          </main>
        </div>

        <div className="mobile-layout">
          <main style={{ flex: 1, overflow: 'auto', paddingBottom: '80px' }}>
            {children}
          </main>
          <MobileNav />
        </div>
      </body>
    </html>
  )
}