import { SETTINGS } from '@/content/data'
import { tel } from '@/lib/format'

/** Кнопка-дзвінок (замість форм запису у версії-візитці). */
export function CallButton({ phone = SETTINGS.mainPhone, className = 'btn btn-ink', children, style }: { phone?: string; className?: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <a href={tel(phone)} className={className} style={style}>
      {children}
    </a>
  )
}
