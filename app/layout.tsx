import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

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
  title: 'SchoolRide – Safer school runs in Mombasa',
  description:
    'Verified boda riders and school vans, live trip updates and simple booking for Mombasa families. Join the SchoolRide waitlist today.',
  openGraph: {
    title: 'SchoolRide – Safer school runs in Mombasa',
    description:
      'Verified boda riders and school vans, live trip updates and simple booking for Mombasa families.',
    type: 'website',
    locale: 'en_KE',
  },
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
      <body>{children}</body>
    </html>
  )
}
