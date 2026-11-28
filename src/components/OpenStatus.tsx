'use client'

import { useEffect, useState } from 'react'
import { openStatus } from '@/lib/format'

type Hours = { weekFrom: number; weekTo: number; satFrom: number; satTo: number }

/** Статус «відчинено / зачинено» рахується в браузері — у статичному сайті час збірки не підходить. */
function useStatus(h: Hours) {
  const [s, setS] = useState<{ open: boolean; until?: string } | null>(null)
  useEffect(() => {
    const upd = () => setS(openStatus(h))
    upd()
    const t = setInterval(upd, 60_000)
    return () => clearInterval(t)
  }, [h.weekFrom, h.weekTo, h.satFrom, h.satTo]) // eslint-disable-line react-hooks/exhaustive-deps
  return s
}

/** Рядок у плитці «Сьогодні» на головній */
export function TodayRow({ label, hours }: { label: string; hours: Hours }) {
  const s = useStatus(hours)
  return (
    <div className="r">
      <span><span className={`dot ${s?.open ? '' : 'off'}`} />{label}</span>
      <b>{s === null ? '…' : s.open ? `до ${s.until}` : 'зачинено'}</b>
    </div>
  )
}

/** Чіп «Відчинено/Зачинено» */
export function OpenChip({ hours, light }: { hours: Hours; light?: boolean }) {
  const s = useStatus(hours)
  return (
    <span className={`chip ${s?.open && !light ? 'ink' : ''}`}>
      <span className={`dot ${s?.open ? '' : 'off'}`} />
      {s === null ? 'Графік' : s.open ? 'Відчинено' : 'Зачинено'}
    </span>
  )
}
