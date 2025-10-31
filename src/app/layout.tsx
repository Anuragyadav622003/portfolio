// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono'
})

export const metadata: Metadata = {
  title: 'Anurag Yadav | Full Stack & ML Engineer',
  description: '500+ LeetCode • Production Systems • Scalable Architecture • Machine Learning',
  keywords: ['Machine Learning', 'Full Stack', 'Backend', 'React', 'Next.js', 'TypeScript'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-background text-white antialiased font-sans">
        <Navigation />
        <div id="home">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}