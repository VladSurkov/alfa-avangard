'use client'

// Новорічна тема (лише в гілці new-year): сніг і шапочка Санти на логотипі.
// Стилі — src/app/winter.css. Щоб прибрати тему, достатньо не зливати цю гілку в main.

import { useEffect, useRef } from 'react'

/**
 * Падаючий сніг на весь екран.
 * Не залежить від прокрутки: полотно закріплене на екрані й має висоту «великого» вікна (100lvh),
 * тож коли на телефоні ховається/з'являється адресний рядок, сніг не перемальовується заново.
 * Сніжинки малюються готовим спрайтом (без розмиття на кожен кадр), швидкість рахується від часу,
 * а не від кадрів — тому рух рівний, навіть якщо телефон під час прокрутки пропускає кадри.
 */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current
    const cx = cv?.getContext('2d')
    if (!cv || !cx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(devicePixelRatio || 1, 2)

    // спрайт сніжинки з м'яким краєм — малюється один раз
    const S = 32
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = S
    const sx = sprite.getContext('2d')!
    const g = sx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.45, 'rgba(255,255,255,.95)')
    g.addColorStop(0.7, 'rgba(225,238,247,.45)')
    g.addColorStop(1, 'rgba(200,222,236,0)')
    sx.fillStyle = g
    sx.fillRect(0, 0, S, S)

    type Flake = { x: number; y: number; r: number; vy: number; sway: number; ph: number; a: number }
    let W = 0, H = 0, flakes: Flake[] = [], raf = 0, last = 0, t = 0
    const make = (y?: number): Flake => ({
      x: Math.random() * W, y: y ?? Math.random() * H, r: Math.random() * 2.6 + 0.8,
      vy: Math.random() * 0.7 + 0.35, sway: Math.random() * 1.2 + 0.4, ph: Math.random() * Math.PI * 2, a: Math.random() * 0.5 + 0.45,
    })
    const count = () => Math.round(Math.min(120, (W * H) / 10000) * (reduce ? 0.35 : 1))

    const setSize = () => {
      // розмір беремо з самого полотна (100vw × 100lvh), а не з innerHeight, який «стрибає» разом з адресним рядком
      const w = cv.clientWidth, h = cv.clientHeight
      if (w === W && h <= H) return false
      const widthChanged = w !== W
      W = w; H = Math.max(h, H)
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
      cx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (widthChanged) flakes = Array.from({ length: count() }, () => make()) // новий розклад лише якщо змінилася ширина (поворот екрана)
      else while (flakes.length < count()) flakes.push(make())
      return true
    }

    const render = () => {
      cx.clearRect(0, 0, W, H)
      for (const f of flakes) {
        const d = f.r * 2.6
        cx.globalAlpha = f.a
        cx.drawImage(sprite, f.x - d / 2, f.y - d / 2, d, d)
      }
      cx.globalAlpha = 1
    }

    const tick = (now: number) => {
      const k = last ? Math.min((now - last) / 16.67, 3) : 1 // 1 = один кадр при 60 fps
      last = now
      t += 0.01 * k
      const wind = Math.sin(t * 0.4) * 0.5
      for (const f of flakes) {
        f.y += f.vy * (f.r / 2) * k
        f.x += (Math.sin(t * f.sway + f.ph) * 0.35 + wind * (f.r / 3)) * k
        if (f.y > H + 5) Object.assign(f, make(-5))
        if (f.x > W + 5) f.x = -5; else if (f.x < -5) f.x = W + 5
      }
      render()
      raf = requestAnimationFrame(tick)
    }

    const onResize = () => { if (setSize() && reduce) render() }
    const onVisible = () => { last = 0 } // після повернення на вкладку — без ривка «наздоганяння»
    setSize()
    if (reduce) render(); else raf = requestAnimationFrame(tick)
    addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVisible)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', onResize); document.removeEventListener('visibilitychange', onVisible) }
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

