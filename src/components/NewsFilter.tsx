'use client'

import { useState } from 'react'
import type { NewsItem } from '@/content/data'
import { NewsTile } from './Cards'

/** Список новин з фільтром у браузері (статичний сайт не має серверних параметрів) */
export function NewsFilter({ items, filters }: { items: NewsItem[]; filters: [string, string][] }) {
  const [f, setF] = useState('all')
  const isType = f === 'promo' || f === 'news'
  const list = items.filter((n) => f === 'all' || (isType ? n.type === f : !n.brand || n.brand === f))
  return (
    <>
      <nav className="filters" aria-label="Фільтр новин">
        {filters.map(([k, t]) => (
          <button key={k} className={f === k ? 'on' : ''} aria-pressed={f === k} onClick={() => setF(k)}>{t}</button>
        ))}
      </nav>
      {list.length ? (
        <div className="news-list">{list.map((n) => <NewsTile key={n.slug} n={n} variant="list" />)}</div>
      ) : (
        <div className="tile empty-tile"><p>Поки що тут порожньо.</p></div>
      )}
    </>
  )
}
