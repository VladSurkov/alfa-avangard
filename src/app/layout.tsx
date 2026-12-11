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

const onest = Onest({ subsets: ['latin', 'cyrillic'], weight: ['400', '500', '600', '700'], variable: '--font-onest', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'Альфа Авангард — офіційний дилер Stellantis у Харкові', template: '%s — Альфа Авангард' },
  description: 'Peugeot, Citroën, Opel, DS та Jeep у Харкові: тест-драйв, офіційний сервіс, кредит і страхування у двох автоцентрах.',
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
        {/* вбудований браузер Telegram: позначити сторінку класом tg, щоб підправити лише там хедер */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(window.TelegramWebviewProxy||window.TelegramWebview||/Telegram/i.test(navigator.userAgent))document.documentElement.classList.add('tg')}catch(e){}" }} />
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
