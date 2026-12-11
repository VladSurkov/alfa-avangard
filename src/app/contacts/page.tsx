import type { Metadata } from 'next'
import { page } from '@/lib/seo'
import { PHOTOS } from '@/content/photos'
import { SETTINGS, buildCenters } from '@/content/data'
import { tel } from '@/lib/format'
import { PageHead } from '@/components/Cards'
import { Contacts } from '@/components/Widgets'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = page({ title: 'Контакти', ogTitle: 'Контакти — Альфа Авангард', description: 'Аерокосмічний проспект, 106 і 314-Б, Харків. Телефони, графік роботи й маршрут до автоцентрів. Тел. (067) 007-13-31.', image: 'contacts', path: 'contacts/' })

export default function ContactsPage() {
  const s = SETTINGS
  const channels = [
    ['lime', tel(s.mainPhone), 'phone-call', s.mainPhone, 'Головний номер для запису'],
    ['', s.telegram, 'telegram-logo', 'Telegram', 'Напишіть нам у месенджер'],
    ['', s.viber, 'chat-circle-dots', 'Viber', 'Напишіть нам у месенджер'],
    ['ink', s.instagram, 'instagram-logo', 'Instagram', 'Новинки та життя команди'],
  ].filter(([, href]) => href) as string[][]
  return (
    <>
      <PageHead crumb="Контакти" title="Ми завжди на зв'язку" text="Два автоцентри на Аерокосмічному проспекті та один номер для запису." photo={PHOTOS.contacts.header} />
      <section className="sec" style={{ paddingTop: 14 }}>
        <div className="wrap">
          <Contacts centers={buildCenters()} />
          <div className="perks" style={{ marginTop: 14 }}>
            {channels.map(([tone, href, ic, t, p]) => (
              <a key={t} className={`tile perk ${tone}`} href={href} target={href.startsWith('tel:') ? undefined : '_blank'} rel="noopener noreferrer">
                <div className="ico"><Icon name={ic} /></div><h4>{t}</h4><p>{p}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
