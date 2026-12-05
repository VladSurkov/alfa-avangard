import type { Metadata } from 'next'
import { SERVICES } from '@/content/site'
import { bg, PHOTOS } from '@/content/photos'
import { PageHead } from '@/components/Cards'
import { CallButton } from '@/components/Call'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = { title: 'Послуги', description: 'Технічне обслуговування, тест-драйв, кредит, страхування, евакуатор і рішення для бізнесу.' }

export default function ServicesPage() {
  return (
    <>
      <PageHead crumb="Послуги" title="Послуги без зайвого клопоту" text="Від першого тест-драйву до евакуатора — один номер телефону і одна команда." photo={PHOTOS.services.header} />
      <section className="sec" style={{ paddingTop: 14 }}>
        <div className="wrap">
          {SERVICES.map((s, i) => {
            const dark = i % 3 === 1
            return (
              <div className="srv" id={s.id} key={s.id}>
                <div className="tile photo"><div className="img-zoom" style={bg(s.img)} /></div>
                <div className={`tile ${dark ? 'ink' : ''}`}>
                  <div className="ico"><Icon name={s.icon} /></div>
                  <h2>{s.title}</h2>
                  <p style={{ fontSize: 17 }}>{s.long}</p>
                  <ul>{s.bullets.map((x) => <li key={x}><Icon name="check" weight="bold" /> {x}</li>)}</ul>
                  <CallButton className={`btn ${dark ? 'btn-lime' : 'btn-ink'}`} style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>
                    <Icon name="phone" weight="bold" /> {s.cta}
                  </CallButton>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
