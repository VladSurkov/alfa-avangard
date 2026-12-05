'use client'

// Новорічна тема (лише в гілці new-year): сніг і шапочка Санти на логотипі.
// Стилі — src/app/winter.css. Щоб прибрати тему, достатньо не зливати цю гілку в main.

import { useEffect, useRef } from 'react'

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

