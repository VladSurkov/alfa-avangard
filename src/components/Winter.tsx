'use client'

// Новорічна тема (лише в гілці new-year): сніг, святкова стрічка, гірлянда, шапочка Санти, кучугура.
// Стилі — src/app/winter.css. Щоб прибрати тему, достатньо не зливати цю гілку в main.

import { useEffect, useRef } from 'react'
import { Icon } from './Icon'

/** Падаючий сніг на весь екран */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const cx = cv?.getContext('2d')
    if (!cv || !cx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    type Flake = { x: number; y: number; r: number; vy: number; sway: number; ph: number; a: number }
    let W = 0, H = 0, flakes: Flake[] = [], t = 0, raf = 0
    const make = (y?: number): Flake => ({
      x: Math.random() * W, y: y ?? Math.random() * H, r: Math.random() * 2.6 + 0.8,
      vy: Math.random() * 0.7 + 0.35, sway: Math.random() * 1.2 + 0.4, ph: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.45,
    })
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      W = innerWidth; H = innerHeight
      cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.round(Math.min(150, (W * H) / 9000) * (reduce ? 0.35 : 1))
      flakes = Array.from({ length: n }, () => make())
    }
    const draw = () => {
      cx.clearRect(0, 0, W, H)
      t += 0.01
      const wind = Math.sin(t * 0.4) * 0.5
      cx.shadowColor = 'rgba(120,160,190,.55)'
      cx.shadowBlur = 3
      for (const f of flakes) {
        if (!reduce) {
          f.y += f.vy * (f.r / 2)
          f.x += Math.sin(t * f.sway + f.ph) * 0.35 + wind * (f.r / 3)
          if (f.y > H + 5) Object.assign(f, make(-5))
          if (f.x > W + 5) f.x = -5; else if (f.x < -5) f.x = W + 5
        }
        cx.beginPath()
        cx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        cx.fillStyle = `rgba(255,255,255,${f.a})`
        cx.fill()
      }
      if (!reduce) raf = requestAnimationFrame(draw)
    }
    const onResize = () => { resize(); if (reduce) draw() }
    resize(); draw()
    addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize) }
  }, [])

  return <canvas id="snow" ref={ref} aria-hidden="true" />
}

/** Святкова стрічка над шапкою */
export function XmasRibbon() {
  return (
    <div className="xmas-ribbon">
      <Icon name="snowflake" weight="bold" />
      <span>Альфа Авангард вітає з <b>Новим 2027 роком</b> і Різдвом — теплих і безпечних доріг!</span>
      <Icon name="snowflake" weight="bold" />
    </div>
  )
}

const COLORS = ['#e5484d', '#f5c84c', '#3fb27f', '#4aa3ff', '#d2f54b']
const BULBS = 24

/** Гірлянда, що провисає під шапкою */
export function Garland() {
  const seg = 100 / BULBS
  let d = 'M0 0'
  for (let i = 1; i <= BULBS; i++) d += ` Q${(i - 0.5) * seg} 16 ${i * seg} 0`
  return (
    <div className="garland" aria-hidden="true">
      <svg className="wire" viewBox="0 0 100 20" preserveAspectRatio="none">
        <path d={d} fill="none" stroke="#3a3d42" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      {Array.from({ length: BULBS }, (_, i) => (
        <span key={i} className="bulb" style={{ left: `${(i + 0.5) * seg}%`, ['--c' as string]: COLORS[i % COLORS.length], ['--d' as string]: `${(i % 4) * 0.4}s` }} />
      ))}
    </div>
  )
}

/** Шапочка Санти на логотипі */
export function SantaHat() {
  return (
    <svg className="santa-hat" viewBox="0 0 40 36" aria-hidden="true">
      <path d="M4 28 C8 12 18 2 30 4 C27 9 30 16 34 21 L36 28 Z" fill="#e5484d" />
      <path d="M30 4 C33 3 37 6 36 10" fill="none" stroke="#c7343a" strokeWidth="2" />
      <rect x="1" y="25" width="37" height="9" rx="4.5" fill="#fff" />
      <circle cx="36" cy="10" r="4" fill="#fff" />
    </svg>
  )
}

/** Кучугура снігу над футером */
export function Drift() {
  return (
    <div className="drift" aria-hidden="true">
      <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path fill="#fff" opacity=".75" d="M0 60 V34 C120 14 220 40 340 26 C470 10 560 36 690 24 C820 12 900 38 1030 22 C1160 8 1280 30 1440 18 V60 Z" />
        <path fill="#111213" d="M0 60 V44 C140 30 260 52 400 40 C540 28 640 50 780 40 C920 30 1020 52 1160 40 C1270 31 1360 44 1440 38 V60 Z" />
      </svg>
    </div>
  )
}
