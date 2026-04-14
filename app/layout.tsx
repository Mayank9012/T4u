import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'Teams4U - 10 Million Digital Twins. One Platform.',
  description: 'Teams4U is building the world\'s largest network of AI digital twins. Personal AI that thinks, earns, and persists across generations. Join the revolution in digital identity.',
  keywords: ['AI', 'digital twin', 'artificial intelligence', 'personal AI', 'enterprise AI', 'autonomous agents', 'AI platform'],
  authors: [{ name: 'Teams4U' }],
  creator: 'Teams4U',
  openGraph: {
    title: 'Teams4U - 10 Million Digital Twins. One Platform.',
    description: 'The world\'s largest network of AI digital twins. Personal AI that thinks, earns, and persists across generations.',
    url: 'https://teams4u.ai',
    siteName: 'Teams4U',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Teams4U - 10 Million Digital Twins. One Platform.',
    description: 'The world\'s largest network of AI digital twins. Personal AI that thinks, earns, and persists across generations.',
    creator: '@teams4u',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
