import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'K-Bridge Co. LTD | International Trade & Consulting',
  description: 'K-Bridge - Your trusted partner for international trade, export/import of industrial goods and equipment, and business consulting services. Based in Incheon, South Korea.',
  keywords: 'international trade, export import, Korea, consulting, industrial equipment, K-Bridge',
  openGraph: {
    title: 'K-Bridge Co. LTD',
    description: 'To the World Through K-Bridge - International Trade & Consulting',
    url: 'https://kbridgekorea.com',
    siteName: 'K-Bridge',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
