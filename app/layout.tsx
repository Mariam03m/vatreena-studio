import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cairo, Baloo_2 } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/lib/language-context'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  variable: '--font-cairo',
  display: 'swap',
})

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-baloo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vatreena — ورش وفعاليات فنية متنقلة | Mobile Art Workshops',
  description:
    'Vatreena is a mobile creative studio from Asyut running art workshops and events — mandala, cake decorating, art journaling, kids activities, university & company events. We come to you. | ورش وفعاليات فنية متنقلة في أسيوط.',
  generator: 'v0.app',
  keywords: [
    'Vatreena',
    'فاترينة',
    'ورش فنية',
    'أسيوط',
    'ماندالا',
    'art workshops',
    'Asyut',
    'mandala',
    'cake decorating',
    'art journaling',
  ],
  openGraph: {
    title: 'Vatreena — Mobile Art Workshops & Events',
    description:
      'Art & creativity, brought to any space in Asyut and beyond. Book a workshop or request a private event.',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#faf3e1',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${baloo.variable} bg-background`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
