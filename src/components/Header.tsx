'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV, LOGO_URL } from '@/content/site'
import { CallButton } from './Call'
import { Icon } from './Icon'

export function Header({ phone }: { phone: string }) {
  const path = usePathname()
  const [menu, setMenu] = useState(false)
  useEffect(() => setMenu(false), [path])
  const on = (h: string) => (h === '/' ? path === '/' : path.startsWith(h))

  return (
    <>
      <header className="hdr">
        <div className="hdr-in">
          <Link href="/" aria-label="Альфа Авангард — на головну">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo" src={LOGO_URL} alt="Альфа Авангард" />
          </Link>
          <nav className="nav" aria-label="Головне меню">
            {NAV.map(([h, t]) => (
              <Link key={h} href={h} className={on(h) ? 'on' : ''} aria-current={on(h) ? 'page' : undefined}>{t}</Link>
            ))}
          </nav>
          <div className="hdr-r">
            <CallButton phone={phone}><Icon name="phone" weight="bold" /> {phone}</CallButton>
            <button className="circle burger" style={{ width: 48, height: 48, background: 'var(--ink)', color: 'var(--lime)' }} aria-label="Меню" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
              <Icon name={menu ? 'x' : 'list'} weight="bold" />
            </button>
          </div>
        </div>
      </header>
      <div className={`mnav ${menu ? 'open' : ''}`}>
        {NAV.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}
        <Link href="/careers">Вакансії</Link>
        <CallButton phone={phone} className="btn btn-lime"><Icon name="phone" weight="bold" /> Зателефонувати</CallButton>
      </div>
    </>
  )
}
