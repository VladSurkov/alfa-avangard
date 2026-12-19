'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Анімації сайту:
// 1) смужка прогресу прокрутки вгорі екрана;
// 2) блоки плавно з'являються, коли до них доходиш під час прокрутки (по черзі, «хвилею»);
// 3) цифри (оцінка в Google, кількість брендів і центрів) «набігають» від нуля.
// Якщо в системі ввімкнено «Зменшити рух» — працює лише смужка прогресу.

const REVEAL = [
  'main section:not(.hero):not(.phead) .sec-head',
  'main section:not(.hero):not(.phead) .tile:not(.pop):not(.bstrip .tile)',
  'main .bstrip',
  'main section:not(.hero):not(.phead) .q',
  '.ftr-top > *',
].join(',')

const COUNT = '.h-rate .big, .perk h4'

function countUp(el: HTMLElement) {
  const text = el.textContent?.trim() ?? ''
  if (!/^\d+(,\d+)?$/.test(text)) return
  const dec = text.includes(',') ? text.split(',')[1].length : 0
  const target = parseFloat(text.replace(',', '.'))
  const t0 = performance.now()
  const dur = 1200
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur)
    const v = target * (1 - Math.pow(1 - k, 3))
    el.textContent = v.toFixed(dec).replace('.', ',')
    if (k < 1) requestAnimationFrame(step)
    else el.textContent = text
  }
  requestAnimationFrame(step)
}

export function Motion() {
  const path = usePathname()

  // смужка прогресу прокрутки
  useEffect(() => {
    const bar = document.getElementById('scroll-progress')
    if (!bar) return
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [path])

  // поява блоків і лічильники
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const els = [...document.querySelectorAll<HTMLElement>(REVEAL)]
    // ховаємо лише те, що нижче екрана і до чого справді можна доскролити:
    // на великому екрані сторінка може вміститися майже вся, і блок біля краю ніколи б не з'явився
    const line = innerHeight * 0.92
    const canScroll = document.documentElement.scrollHeight - innerHeight - scrollY
    const below = els.filter((el) => {
      const top = el.getBoundingClientRect().top
      return top > line && top - canScroll < line - 60
    })
    below.forEach((el) => {
      const sibs = [...(el.parentElement?.children ?? [])].filter((c) => below.includes(c as HTMLElement))
      el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 5) * 70}ms`)
      el.classList.add('rv')
    })

    const done = (e: TransitionEvent) => {
      const el = e.currentTarget as HTMLElement
      if (e.target !== el) return
      el.classList.remove('rv', 'rv-in')
      el.style.removeProperty('--d')
      el.removeEventListener('transitionend', done)
    }

    const counters = new Set(document.querySelectorAll<HTMLElement>(COUNT))
    const io = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue
        const el = en.target as HTMLElement
        io.unobserve(el)
        if (el.classList.contains('rv')) {
          el.addEventListener('transitionend', done)
          el.classList.add('rv-in')
        }
        el.querySelectorAll<HTMLElement>(COUNT).forEach((c) => { counters.delete(c); countUp(c) })
        if (counters.has(el)) { counters.delete(el); countUp(el) }
      }
    }, { rootMargin: '0px 0px -8% 0px' })

    below.forEach((el) => io.observe(el))
    counters.forEach((c) => io.observe(c))
    return () => {
      io.disconnect()
      // футер спільний для всіх сторінок: без цього після переходу він лишався б прозорим
      below.forEach((el) => {
        el.classList.remove('rv', 'rv-in')
        el.style.removeProperty('--d')
        el.removeEventListener('transitionend', done)
      })
    }
  }, [path])

  return <div id="scroll-progress" aria-hidden="true" />
}
