import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header, { BottomNav } from '@/components/layout/Header'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NexusHR - まだ、ここにない、出会い。',
  description: '求人検索、企業の口コミ、スカウト機能が一体となった次世代のHRプラットフォーム。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className="dark scroll-smooth">
      <body className={`${inter.className} bg-black text-white antialiased min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1 pb-16 md:pb-0">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
