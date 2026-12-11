import type { Metadata, Viewport } from 'next'
import { Onest } from 'next/font/google'
import '@phosphor-icons/web/duotone'
import '@phosphor-icons/web/bold'
import '@phosphor-icons/web/fill'
import './globals.css'
import './winter.css'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Motion } from '@/components/Motion'
import { Snow } from '@/components/Winter'
import { BRANDS, SETTINGS } from '@/content/data'
import { page, SITE_NAME, SITE_URL } from '@/lib/seo'

const onest = Onest({ subsets: ['latin', 'cyrillic'], weight: ['400', '500', '600', '700'], variable: '--font-onest', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Альфа Авангард — офіційний дилер Stellantis у Харкові', template: '%s — Альфа Авангард' },
  applicationName: SITE_NAME,
  ...page({
    ogTitle: 'Альфа Авангард — офіційний дилер Stellantis у Харкові',
    description: 'Peugeot, Citroën, Opel, DS і Jeep у Харкові: тест-драйв, офіційний сервіс, кредит і страхування у двох автоцентрах. Тел. (067) 007-13-31',
    image: 'home',
  }),
}

// колір панелей браузера на телефоні (Safari/Chrome) — під тон фону сайту
export const viewport: Viewport = { themeColor: '#ecede8' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': BRANDS.map((b) => ({
      '@type': 'AutoDealer',
      name: `Альфа Авангард — ${b.name}`,
      brand: b.name,
      telephone: b.phones[0]?.number,
      email: b.email,
      address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: 'Харків', addressCountry: 'UA' },
      openingHours: [`Mo-Fr ${b.weekFrom}:00-${b.weekTo}:00`, `Sa ${b.satFrom}:00-${b.satTo}:00`],
    })),
  }
  return (
    <html lang="uk" className={onest.variable} data-scroll-behavior="smooth">
      <body className="site">
        <Motion />
        <Snow />
        <Header phone={SETTINGS.mainPhone} />
        <main>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
