'use client'

import { useEffect, useRef } from 'react'

// Стрічка карток, яку гортають вбік, з повзунком під нею.
// Повзунок видно лише на комп'ютері (див. .bslider у globals.css), на телефоні гортають пальцем.

export function BrandStrip({ children }: { children: React.ReactNode }) {
  const strip = useRef<HTMLDivElement>(null)
  const range = useRef<HTMLInputElement>(null)
  const free = useRef<ReturnType<typeof setTimeout>>(undefined)

  // стрічка → повзунок: положення і ширина ручки
  useEffect(() => {
    const el = strip.current
    const input = range.current
    if (!el || !input) return
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth
      input.parentElement!.hidden = max < 2
      input.style.setProperty('--thumb', `${(input.clientWidth * el.clientWidth) / el.scrollWidth}px`)
      if (!input.matches(':active')) input.value = String(max > 0 ? (el.scrollLeft / max) * 1000 : 0)
    }
    sync()
    el.addEventListener('scroll', sync, { passive: true })
    const ro = new ResizeObserver(sync)
    ro.observe(el)
    return () => { el.removeEventListener('scroll', sync); ro.disconnect(); clearTimeout(free.current) }
  }, [])

  // плавно доїхати до картки; прилипання вимкнене, доки їдемо, інакше стрічка стрибає
  const glide = (left: number) => {
    const el = strip.current!
    el.style.scrollSnapType = 'none'
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left, behavior: calm ? 'auto' : 'smooth' })
    clearTimeout(free.current)
    free.current = setTimeout(() => { el.style.scrollSnapType = '' }, 700)
  }

  const stops = () => {
    const el = strip.current!
    const max = el.scrollWidth - el.clientWidth
    const first = (el.children[0] as HTMLElement).offsetLeft
    const all = [...el.children].map((c) => Math.min(max, (c as HTMLElement).offsetLeft - first))
    return [...new Set(all)]
  }

  const onInput = () => {
    const el = strip.current!
    clearTimeout(free.current)
    el.style.scrollSnapType = 'none'
    el.scrollTo({ left: (Number(range.current!.value) / 1000) * (el.scrollWidth - el.clientWidth), behavior: 'instant' })
  }

  const onRelease = () => {
    const x = strip.current!.scrollLeft
    glide(stops().reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a)))
  }

  const onKey = (e: React.KeyboardEvent) => {
    const x = strip.current!.scrollLeft
    const s = stops()
    const to = {
      ArrowRight: s.find((v) => v > x + 2) ?? s[s.length - 1],
      ArrowLeft: [...s].reverse().find((v) => v < x - 2) ?? 0,
      Home: 0,
      End: s[s.length - 1],
    }[e.key]
    if (to === undefined) return
    e.preventDefault()
    glide(to)
  }

  return (
    <>
      <div className="bstrip" ref={strip}>{children}</div>
      <div className="bslider">
        <input ref={range} type="range" min={0} max={1000} step="any" defaultValue={0} aria-label="Гортати бренди"
          onInput={onInput} onPointerUp={onRelease} onPointerCancel={onRelease} onKeyDown={onKey} />
      </div>
    </>
  )
}
