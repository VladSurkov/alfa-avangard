import Link from 'next/link'
import { BRANDS, SETTINGS, buildCenters } from '@/content/data'
import { tel } from '@/lib/format'
import { CallButton } from './Call'
import { Icon } from './Icon'

export function Footer() {
  const brands = BRANDS
  const settings = SETTINGS
  const addresses = buildCenters().map((c) => c.address)
  const socials = [
    ['telegram', 'telegram-logo', 'Telegram'],
    ['viber', 'chat-circle-dots', 'Viber'],
    ['instagram', 'instagram-logo', 'Instagram'],
    ['facebook', 'facebook-logo', 'Facebook'],
  ] as const
  return (
    <>
      <footer className="ftr">
        <div className="wrap">
          <div className="ftr-top">
            <div>
              <p className="big">Їдьте далі.<br /><em>Про решту</em> подбаємо ми.</p>
              <div className="social">
                {socials.map(([k, ic, label]) => {
                  const href = settings[k as keyof typeof settings]
                  return href ? <a key={k} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon name={ic} /></a> : null
                })}
              </div>
            </div>
            <div><h5>Бренди</h5><ul>{brands.map((b) => <li key={b.slug}><Link href={`/brands/${b.slug}`}>{b.name}</Link></li>)}</ul></div>
            <div><h5>Компанія</h5><ul><li><Link href="/services">Послуги</Link></li><li><Link href="/news">Новини</Link></li><li><Link href="/about">Про нас</Link></li><li><Link href="/careers">Вакансії</Link></li><li><Link href="/contacts">Контакти</Link></li></ul></div>
            <div><h5>Зв&apos;язок</h5><ul><li><a href={tel(settings.mainPhone)}>{settings.mainPhone}</a></li>{addresses.map((a) => <li key={a}>{a}</li>)}</ul></div>
          </div>
          <div className="ftr-bottom">
            <span>© {new Date().getFullYear()} Альфа Авангард · Офіційний дилер Stellantis у Харкові</span>
            <span>Харків</span>
          </div>
          <p className="credit">Тимчасові фото: Unsplash. Іконки: Phosphor Icons.</p>
        </div>
      </footer>
      <div className="fab"><CallButton className="btn btn-lime"><Icon name="phone" weight="bold" /> Зателефонувати</CallButton></div>
    </>
  )
}
