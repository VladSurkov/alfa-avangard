'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV } from '@/content/site'
import logo from '@/assets/logo.svg'
import { BRANDS } from '@/content/data'
import { tel } from '@/lib/format'
import { CallButton } from './Call'
import { Icon } from './Icon'
import { Garland, SantaHat } from './Winter'

const MOBILE_NAV = NAV

export function Header({ phone }: { phone: string }) {
  const path = usePathname()
  const [menu, setMenu] = useState(false)
  const on = (h: string) => (h === '/' ? path === '/' : path.startsWith(h))

  // закрити меню при переході на іншу сторінку
  useEffect(() => setMenu(false), [path])

  // поки меню відкрите: не прокручувати сторінку під ним, сховати плаваючу кнопку, закривати по Esc
  useEffect(() => {
    document.body.classList.toggle('menu-open', menu)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    if (menu) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menu])

  const b0 = BRANDS[0]

  return (
    <>
      <header className={`hdr ${menu ? 'is-open' : ''}`}>
        <div className="hdr-in">
          <Link href="/" className="logo-link" aria-label="Альфа Авангард — на головну">
            <span className="logo" style={{ ['--logo' as string]: `url("${logo.src}")` }} />
            <SantaHat />
          </Link>
          <nav className="nav" aria-label="Головне меню">
            {NAV.map(([h, t]) => (
              <Link key={h} href={h} className={on(h) ? 'on' : ''} aria-current={on(h) ? 'page' : undefined}>{t}</Link>
            ))}
          </nav>
          <div className="hdr-r">
            <CallButton phone={phone}><Icon name="phone" weight="bold" /> {phone}</CallButton>
            <button className={`burger ${menu ? 'is-open' : ''}`} aria-label={menu ? 'Закрити меню' : 'Відкрити меню'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
              <span /><span /><span />
            </button>
          </div>
          <Garland />
        </div>
      </header>

      <div id="mobile-menu" className={`mnav ${menu ? 'open' : ''}`} aria-hidden={!menu}>
        <nav className="mnav-links" aria-label="Мобільне меню">
          {MOBILE_NAV.map(([h, t], i) => (
            <Link key={h} href={h} className={on(h) ? 'on' : ''} style={{ ['--i' as string]: i }} tabIndex={menu ? 0 : -1}>
              <span className="mnav-n">0{i + 1}</span>
              <span className="mnav-t">{t}</span>
              <Icon name="arrow-up-right" weight="bold" />
            </Link>
          ))}
        </nav>

        <div className="mnav-card" style={{ ['--i' as string]: MOBILE_NAV.length }}>
          <span className="mnav-label">Запис і консультації</span>
          <a className="mnav-phone" href={tel(phone)} tabIndex={menu ? 0 : -1}>{phone}</a>
          <span className="mnav-hours">
            <Icon name="clock" /> Пн–Пт {b0.weekFrom}:00–{b0.weekTo}:00 · Сб {b0.satFrom}:00–{b0.satTo}:00
          </span>
          <CallButton phone={phone} className="btn btn-lime mnav-call"><Icon name="phone" weight="bold" /> Зателефонувати</CallButton>
        </div>
      </div>
    </>
  )
}
