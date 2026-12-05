import type { Metadata } from 'next'
import { PHOTOS } from '@/content/photos'
import { BRANDS } from '@/content/data'
import { BrandCard, PageHead } from '@/components/Cards'
import { CallButton } from '@/components/Call'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = { title: 'Бренди', description: 'Peugeot, Citroën, Opel, DS та Jeep у Харкові — автоцентри, сервіс і контакти.' }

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
