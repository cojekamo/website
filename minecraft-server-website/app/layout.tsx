import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bungee, Rubik } from 'next/font/google'
import './globals.css'

const geist = Rubik({ subsets: ['latin'], variable: '--font-geist' })
const pixel = Bungee({ subsets: ['latin'], weight: '400', variable: '--font-pixel' })

export const metadata: Metadata = {
  title: 'MoneySMP Season 2 — Java & Bedrock Minecraft Survival Server',
  description:
    'Join MoneySMP.net, a Java & Bedrock crossplay Minecraft SMP for 1.21.9+. Grab the IP, join the Discord, and vote for daily rewards.',
  openGraph: {
    title: 'MoneySMP.net',
    description: 'Java & Bedrock crossplay Minecraft SMP — 1.21.9+',
    images: ['/images/banner.png'],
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
  colorScheme: 'dark',
  themeColor: '#17130f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${pixel.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
