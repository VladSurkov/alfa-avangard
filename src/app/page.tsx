import Link from 'next/link'
import { IMG, PERKS, SERVICES } from '@/content/site'
import { BRANDS, FAQ, SETTINGS, buildCenters, newsSorted } from '@/content/data'
import { placeholder, tel } from '@/lib/format'
import { BrandCard, NewsTile, SecHead } from '@/components/Cards'
import { CallButton } from '@/components/Call'
import { TodayRow } from '@/components/OpenStatus'
import { Contacts, Faq } from '@/components/Widgets'
import { Go, Icon } from '@/components/Icon'

const SVC_LAYOUT = ['wide photo', '', 'ink', 'lime', '', 'wide photo']

export default function HomePage() {
  const centers = buildCenters()
  const news = newsSorted()

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="tile photo h-main pop">
            <div className="img-zoom" style={{ backgroundImage: `url('${IMG.showroom}')` }} />
            <div className="in">
              <span className="chip glass"><Icon name="seal-check" weight="fill" /> Офіційний дилер Stellantis · Харків</span>
              <h1>П&apos;ять брендів. Три центри. <em>Один</em> сервіс.</h1>
              <p>Peugeot, Citroën, Opel, DS і Jeep — обирайте, тестуйте, обслуговуйте. Ми поруч на кожному кілометрі.</p>
              <div className="acts">
                <a className="btn btn-lime" href="#brands">Обрати бренд <Icon name="arrow-down" weight="bold" /></a>
                <CallButton className="btn btn-glass"><Icon name="phone" /> {SETTINGS.mainPhone}</CallButton>
              </div>
            </div>
          </div>
          <a href={tel(SETTINGS.mainPhone)} className="tile lime h-book pop">
            <div className="top-row"><div className="ico"><Icon name="calendar-check" /></div><Go tone="ink" /></div>
            <div><h3>Запис на ТО<br />за телефоном</h3><p style={{ marginTop: 8 }}>{SETTINGS.mainPhone}</p></div>
          </a>
          <div className="tile ink h-rate pop">
            <div className="top-row"><span className="stars">★★★★★</span><Icon name="google-logo" /></div>
            <div><div className="big">{placeholder(SETTINGS.rating)}</div><p style={{ marginTop: 8 }}>середня оцінка у Google{SETTINGS.reviews ? ` · ${SETTINGS.reviews} відгуків` : ''}</p></div>
          </div>
          <div className="tile h-open pop">
            <div className="top-row"><b style={{ fontSize: 18 }}>Сьогодні</b><Icon name="clock" /></div>
            <div className="lst">
              {centers.map((c) => <TodayRow key={c.address} label={c.brands.join(' · ')} hours={c.hours} />)}
            </div>
          </div>
          <Link href="/services#testdrive" className="tile photo h-test pop">
            <div className="img-zoom" style={{ backgroundImage: `url('${IMG.interior}')` }} />
            <div className="in"><h3 style={{ fontSize: 24 }}>Тест-драйв<br />з доставкою</h3></div>
          </Link>
        </div>
      </section>

      <section className="sec" id="brands">
        <div className="wrap">
          <SecHead eyebrow="Бренди" title="Знайдіть свій автомобіль"><p>Гортайте вбік — кожен бренд має власний автоцентр, сервіс і команду.</p></SecHead>
          <div className="bstrip">{BRANDS.map((b) => <BrandCard key={b.slug} b={b} />)}</div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Послуги" title="Усе, що потрібно вашому авто">
            <Link className="btn btn-white" href="/services">Усі послуги <Icon name="arrow-right" weight="bold" /></Link>
          </SecHead>
          <div className="svc-grid">
            {SERVICES.map((s, i) => {
              const layout = SVC_LAYOUT[i] ?? ''
              const isPhoto = layout.includes('photo')
              return (
                <Link key={s.id} className={`tile svc-tile ${layout}`} href={`/services#${s.id}`}>
                  {isPhoto && <div className="img-zoom" style={{ backgroundImage: `url('${s.img}')` }} />}
                  <div className={isPhoto ? 'in' : ''} style={{ display: 'flex', flexDirection: 'column', gap: 12, height: '100%' }}>
                    {!isPhoto && <div className="top-row"><div className="ico"><Icon name={s.icon} /></div></div>}
                    <div className="bottom"><div><h3>{s.title}</h3><p style={{ marginTop: 8 }}>{s.short}</p></div><Go /></div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap perks">
          {PERKS.map(([ic, t, p], k) => (
            <div key={t} className={`tile perk ${k === 1 ? 'ink' : ''}`}><div className="ico"><Icon name={ic} /></div><h4>{t}</h4><p>{p}</p></div>
          ))}
        </div>
      </section>

      {news.length >= 3 && (
        <section className="sec">
          <div className="wrap">
            <SecHead eyebrow="Новини та акції" title="Що нового в Альфа Авангард">
              <Link className="btn btn-white" href="/news">Усі новини <Icon name="arrow-right" weight="bold" /></Link>
            </SecHead>
            <div className="news-grid">
              <NewsTile n={news[0]} variant="big" />
              {news.slice(1, 5).map((n) => <NewsTile key={n.slug} n={n} />)}
            </div>
          </div>
        </section>
      )}

      <section className="sec">
        <div className="wrap faq-wrap">
          <div className="tile ink" style={{ justifyContent: 'space-between', minHeight: 420 }}>
            <div>
              <span className="eyebrow" style={{ color: 'rgba(255,255,255,.6)' }}>Питання та відповіді</span>
              <h2 style={{ fontSize: 'clamp(34px,4vw,54px)', marginTop: 14 }}>Часті запитання</h2>
            </div>
            <div>
              <p style={{ marginBottom: 18 }}>Не знайшли відповідь? Зателефонуйте нам — підкажемо.</p>
              <CallButton className="btn btn-lime"><Icon name="phone" /> {SETTINGS.mainPhone}</CallButton>
            </div>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SecHead eyebrow="Контакти" title="Приїжджайте в гості" />
          <Contacts centers={centers} />
        </div>
      </section>
    </>
  )
}
