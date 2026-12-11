import type { Metadata } from 'next'
import { page } from '@/lib/seo'
import { PHOTOS } from '@/content/photos'
import { BRANDS } from '@/content/data'
import { BrandCard, PageHead } from '@/components/Cards'
import { CallButton } from '@/components/Call'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = page({ title: 'Бренди', ogTitle: "П'ять брендів у Харкові — Альфа Авангард", description: 'Peugeot, Citroën, Opel, DS і Jeep у Харкові: два автоцентри на Аерокосмічному проспекті, сервіс і контакти. Тел. (067) 007-13-31.', image: 'brands', path: 'brands/' })

export default function BrandsPage() {
  return (
    <>
      <PageHead crumb="Бренди" title="П'ять брендів — одна команда" text="Модельний ряд і ціни — на офіційних сайтах брендів. Тут — автоцентри, сервіс і контакти." photo={PHOTOS.brands.header} />
      <section className="sec" style={{ paddingTop: 14 }}>
        <div className="wrap news-list" style={{ gridAutoRows: 460 }}>
          {BRANDS.map((b) => <BrandCard key={b.slug} b={b} photo={PHOTOS.brands.cards[b.slug]} />)}
          <div className="tile lime" style={{ justifyContent: 'space-between' }}>
            <div className="ico"><Icon name="question" /></div>
            <div>
              <h3>Не знаєте, що обрати?</h3>
              <p style={{ margin: '10px 0 20px' }}>Консультант допоможе порівняти моделі різних брендів.</p>
              <CallButton><Icon name="phone" /> Зателефонувати</CallButton>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
