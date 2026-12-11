import type { Metadata } from 'next'
import { page } from '@/lib/seo'
import { TEAM } from '@/content/site'
import { bg, PHOTOS } from '@/content/photos'
import { SETTINGS } from '@/content/data'
import { placeholder } from '@/lib/format'
import { PageHead } from '@/components/Cards'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = page({ title: 'Про нас', ogTitle: 'Про нас — Альфа Авангард', description: "35 фахівців і 12 років на ринку. Два автоцентри Альфа Авангард у Харкові: продаж і сервіс п'яти брендів Stellantis.", image: 'about', path: 'about/' })

export default function AboutPage() {
  const s = SETTINGS
  const stats = [
    ['lime', 'car', '5', 'брендів під одним дахом'],
    ['', 'buildings', '2', 'автоцентри в Харкові'],
    ['ink', 'users-three', placeholder(s.staff), 'фахівців у команді'],
    ['', 'calendar-star', placeholder(s.years), 'років на ринку'],
  ]
  return (
    <>
      <PageHead crumb="Про нас" title="Люди, які люблять автомобілі" text="Ми — команда з двох автоцентрів у Харкові. Продаємо, обслуговуємо й допомагаємо власникам п'яти брендів Stellantis." photo={PHOTOS.about.header} />
      <section className="sec" style={{ paddingTop: 14 }}>
        <div className="wrap">
          <div className="perks" style={{ marginBottom: 14 }}>
            {stats.map(([tone, ic, v, l]) => (
              <div key={l} className={`tile perk ${tone}`}><div className="ico"><Icon name={ic} /></div><h4 style={{ fontSize: 48 }}>{v}</h4><p>{l}</p></div>
            ))}
          </div>
          <div className="team">
            {TEAM.map((t) => (
              <div key={t.title} className="tile photo">
                <div className="img-zoom" style={bg(t.img)} />
                <div className="in"><h3>{t.title}</h3><p style={{ marginTop: 10, maxWidth: 480 }}>{t.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
