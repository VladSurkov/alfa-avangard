import type { Metadata } from 'next'
import { page } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BRANDS, getBrand } from '@/content/data'
import { PHOTOS } from '@/content/photos'
import { tel } from '@/lib/format'
import { CallButton } from '@/components/Call'
import { OpenChip } from '@/components/OpenStatus'
import { Address } from '@/components/Address'
import { Icon } from '@/components/Icon'

export const dynamicParams = false
export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBrand((await params).slug)
  return b ? page({ title: `${b.name} у Харкові`, ogTitle: `${b.name} у Харкові — Альфа Авангард`, description: `Офіційний дилер ${b.name} у Харкові. ${b.line} ${b.address}. Тел. ${b.phones[0].number}.`, image: `brand-${b.slug}`, path: `brands/${b.slug}/` }) : {}
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const b = getBrand(slug)
  if (!b) notFound()
  const route = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Харків, ' + b.address)}`
  const wide = PHOTOS.brandPage.wide[b.slug]
  const hours = { weekFrom: b.weekFrom, weekTo: b.weekTo, satFrom: b.satFrom, satTo: b.satTo }

  return (
    <>
      <section className="phead">
        <div className="wrap">
          <div className="tile photo bp-big pop">
            <div className="img-zoom" style={{ backgroundImage: `url('${wide.src}')`, backgroundPosition: wide.pos ?? 'center' }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="logo-badge"><img src={b.logo} alt={`Логотип ${b.name}`} /></div>
            <div className="in">
              <div className="crumbs"><Link href="/">Головна</Link> / <Link href="/brands">Бренди</Link> / {b.name}</div>
              <h1 style={{ marginTop: 14 }}>{b.name}</h1>
              <p style={{ fontSize: 19, marginTop: 12, maxWidth: 560 }}>{b.line}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 26, flexWrap: 'wrap' }}>
                <a className="btn btn-lime" href={b.site} target="_blank" rel="noopener noreferrer">Модельний ряд <Icon name="arrow-square-out" weight="bold" /></a>
                <CallButton phone={b.phones[0].number} className="btn btn-glass"><Icon name="phone" /> {b.phones[0].number}</CallButton>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 14 }}>
        <div className="wrap bp-grid">
          <div className="tile">
            <div className="top-row"><div className="ico"><Icon name="map-pin" /></div></div>
            <p style={{ marginTop: 'auto' }}>Адреса</p>
            <h3><Address value={b.address} /></h3>
            <a className="btn btn-ink btn-sm" style={{ alignSelf: 'flex-start', marginTop: 16 }} target="_blank" rel="noopener noreferrer" href={route}>Маршрут</a>
          </div>
          <div className="tile ink">
            <div className="top-row"><div className="ico"><Icon name="phone" /></div></div>
            <div style={{ marginTop: 'auto' }}>
              {b.phones.map((p) => <div className="kv" key={p.label + p.number}><span>{p.label}</span><a href={tel(p.number)}>{p.number}</a></div>)}
              <div className="kv" style={{ border: 0 }}><span>Email</span><a href={`mailto:${b.email}`}>{b.email}</a></div>
            </div>
          </div>
          <div className="tile">
            <div className="top-row"><div className="ico"><Icon name="clock" /></div><OpenChip hours={hours} /></div>
            <div style={{ marginTop: 'auto' }}>
              <div className="kv"><span>Пн–Пт</span><b>{b.weekFrom}:00–{b.weekTo}:00</b></div>
              <div className="kv"><span>Субота</span><b>{b.satFrom}:00–{b.satTo}:00</b></div>
              <div className="kv" style={{ border: 0 }}><span>Неділя</span><b>вихідний</b></div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
