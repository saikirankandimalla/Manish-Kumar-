import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Live Real Estate Masterclass – ₹99 | Hyderabad School of Real Estate',
  description:
    'Learn real estate live with Manish Kumar Netha – 10+ years of industry experience and 80+ sessions across Telangana, Andhra Pradesh and Dubai. Reserve your seat for ₹99.',
  metadataBase: new URL('https://hsre.in'),
  openGraph: {
    title: 'Live Real Estate Masterclass – ₹99 | HSRE',
    description: 'Learn real estate live with Manish Kumar Netha. Reserve your seat for ₹99.',
    siteName: 'Hyderabad School of Real Estate',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${manrope.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
