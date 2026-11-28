import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { NEWS, getBrand, newsSorted } from '@/content/data'
import { fmtDate } from '@/lib/format'
import { NewsTile, SecHead } from '@/components/Cards'
import { CallButton } from '@/components/Call'
import { Icon } from '@/components/Icon'

export const dynamicParams = false
export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }))
}

const find = (slug: string) => NEWS.find((n) => n.slug === slug)

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = find((await params).slug)
  return n ? { title: n.title, description: n.excerpt, openGraph: { images: [n.cover] } } : {}
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const n = find(slug)
  if (!n) notFound()
  const brand = n.brand ? getBrand(n.brand) : null
  const more = newsSorted().filter((x) => x.slug !== n.slug).slice(0, 3)

  return (
    <>
      <section className="phead">
        <div className="wrap art">
          <div className="tile pop">
            <Link href="/news" style={{ fontWeight: 600, color: 'var(--muted)', display: 'inline-flex', gap: 8, alignItems: 'center' }}><Icon name="arrow-left" weight="bold" /> Усі новини</Link>
            <div style={{ display: 'flex', gap: 6, marginTop: 28, flexWrap: 'wrap' }}>
              {n.type === 'promo' ? <span className="chip lime">Акція</span> : <span className="chip">Новина</span>}
              {brand && <span className="chip">{brand.name}</span>}
              <span className="chip">{fmtDate(n.publishedAt)}</span>
            </div>
            <h1>{n.title}</h1>
            <p className="lead">{n.excerpt}</p>
          </div>
          <div className="cover" style={{ backgroundImage: `url('${n.cover}')` }} role="img" aria-label={n.title} />
          <div className="tile"><div className="text rich">{n.body.map((p, i) => <p key={i}>{p}</p>)}</div></div>
          {n.type === 'promo' && (
            <div className="tile lime" style={{ marginTop: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
              <div><h3>Скористатися пропозицією</h3>{n.validUntil && <p style={{ marginTop: 6 }}>Діє до {fmtDate(n.validUntil)}</p>}</div>
              <CallButton><Icon name="phone" /> Зателефонувати</CallButton>
            </div>
          )}
        </div>
      </section>
      {more.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <SecHead title="Читайте також" />
            <div className="news-list">{more.map((x) => <NewsTile key={x.slug} n={x} variant="list" />)}</div>
          </div>
        </section>
      )}
    </>
  )
}
