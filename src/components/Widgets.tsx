'use client'

import { useState } from 'react'
import { tel } from '@/lib/format'
import { CallButton } from './Call'
import { Address } from './Address'
import { Icon } from './Icon'

// ---------- FAQ ----------
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="faq">
      {items.map((it, i) => (
        <div key={i} className={`q ${open === i ? 'open' : ''}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {it.q}
            <Icon name="plus" weight="bold" />
          </button>
          <div className="a"><p>{it.a}</p></div>
        </div>
      ))}
    </div>
  )
}

// ---------- Контакти з вкладками за адресами ----------
export type Center = {
  address: string
  brands: string[]
  phones: { brand: string; label: string; number: string }[]
  weeks: { time: string; brands: string }[]
  sats: { time: string; brands: string }[]
  firstBrand: string
}

export function Contacts({ centers }: { centers: Center[] }) {
  const [sel, setSel] = useState(0)
  const c = centers[sel]
  if (!c) return null
  const q = encodeURIComponent('Харків, ' + c.address)
  return (
    <>
      <div className="ctabs" role="tablist">
        {centers.map((x, i) => (
          <button key={x.address} role="tab" aria-selected={i === sel} className={i === sel ? 'on' : ''} onClick={() => setSel(i)}>{x.address}</button>
        ))}
      </div>
      <div className="cgrid">
        <div className="tile ink">
          <span className="chip lime" style={{ alignSelf: 'flex-start', marginBottom: 16 }}>{c.brands.join(' · ')}</span>
          <h3><Address value={c.address} /></h3>
          <p style={{ marginBottom: 14 }}>Харків</p>
          {c.phones.map((p) => (
            <div className="kv" key={p.brand + p.label + p.number}><span>{p.brand} · {p.label}</span><a href={tel(p.number)}>{p.number}</a></div>
          ))}
          {c.weeks.map((h) => <div className="kv" key={h.time}><span>Пн–Пт{h.brands && ` · ${h.brands}`}</span><b>{h.time}</b></div>)}
          {c.sats.map((h) => <div className="kv" key={h.time}><span>Субота{h.brands && ` · ${h.brands}`}</span><b>{h.time}</b></div>)}
          <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 24, flexWrap: 'wrap' }}>
            <a className="btn btn-lime" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}><Icon name="navigation-arrow" /> Маршрут</a>
            <CallButton phone={c.phones[0]?.number} className="btn btn-glass"><Icon name="phone" /> Зателефонувати</CallButton>
          </div>
        </div>
        <div className="map"><iframe title={`Карта: ${c.address}`} loading="lazy" src={`https://www.google.com/maps?q=${q}&output=embed`} /></div>
      </div>
    </>
  )
}
