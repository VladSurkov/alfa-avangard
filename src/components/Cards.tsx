import Link from 'next/link'
import { type Brand, type NewsItem, brandShort, getBrand } from '@/content/data'
import { dayMonth } from '@/lib/format'
import { Go, Icon } from './Icon'

export function BrandCard({ b }: { b: Brand }) {
  return (
    <Link className="tile photo bcard" href={`/brands/${b.slug}`}>
      <div className="img-zoom" style={{ backgroundImage: `url('${b.photo}')` }} />
      <div className="logo-badge">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={b.logo} alt={`Логотип ${b.name}`} />
      </div>
      <Go />
      <div className="in"><h3>{b.name}</h3><p>{b.line}</p></div>
    </Link>
  )
}

export function NewsTile({ n, variant = 'small' }: { n: NewsItem; variant?: 'small' | 'big' | 'list' }) {
  const brand = n.brand ? getBrand(n.brand) : null
  const showExcerpt = variant !== 'small'
  return (
    <Link className={`tile photo ncard ${variant === 'big' ? 'n-big' : ''}`} href={`/news/${n.slug}`}>
      <div className="img-zoom" style={{ backgroundImage: `url('${n.cover}')` }} />
      <div className="chips">
        {n.type === 'promo' ? <span className="chip lime"><Icon name="lightning" weight="fill" /> Акція</span> : <span className="chip glass">Новина</span>}
        {brand && <span className="chip glass">{brandShort(brand)}</span>}
      </div>
      <div className="in">
        <span className="chip glass" style={{ marginBottom: 12 }}>
          {n.type === 'promo' && n.validUntil ? `до ${dayMonth(n.validUntil)}` : dayMonth(n.publishedAt)}
        </span>
        <h3>{n.title}</h3>
        {showExcerpt && <p>{n.excerpt}</p>}
      </div>
    </Link>
  )
}

export function PageHead({ crumb, title, text, img, pos }: { crumb: React.ReactNode; title: string; text?: string; img: string; pos?: string }) {
  return (
    <section className="phead">
      <div className="wrap">
        <div className="tile photo pop">
          <div className="img-zoom" style={{ backgroundImage: `url('${img}')`, backgroundPosition: pos }} />
          <div className="in">
            <div className="crumbs"><Link href="/">Головна</Link> / {crumb}</div>
            <h1>{title}</h1>
            {text && <p>{text}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

export function SecHead({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="sec-head">
      <div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2></div>
      {children}
    </div>
  )
}
