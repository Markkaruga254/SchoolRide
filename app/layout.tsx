import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/components/LanguageProvider'
import { siteConfig } from '@/lib/config'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'SchoolRide – Safer school runs in Mombasa',
    template: '%s | SchoolRide',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'SchoolRide – Safer school runs in Mombasa',
    description: siteConfig.description,
    type: 'website',
    locale: 'en_KE',
    siteName: siteConfig.name,
    url: siteConfig.url,
    images: [
      {
        url: '/images/hero-schoolride-mombasa-og.webp',
        width: 1200,
        height: 630,
        alt: 'Verified school transport in Mombasa County',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SchoolRide – Safer school runs in Mombasa',
    description: siteConfig.description,
    images: ['/images/hero-schoolride-mombasa-og.webp'],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable}`}
    >
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  )
}
