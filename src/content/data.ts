// Усі дані сайту-візитки в одному файлі. Щоб змінити телефон, адресу чи вакансію —
// відредагуйте цей файл і перезберіть сайт (npm run build).
import { IMG } from './site'

const LOGO = (n: string) => `https://www.alfaavangard.kh.ua/assets/${n}`

export type Brand = {
  slug: string
  name: string
  short?: string
  line: string
  logo: string
  photo: string
  site: string
  address: string
  email: string
  phones: { label: string; number: string }[]
  weekFrom: number
  weekTo: number
  satFrom: number
  satTo: number
}

export type Job = { title: string; where: string; salary: string; tags: string[] }

export const SETTINGS = {
  mainPhone: '(067) 007-13-31',
  // Поки порожньо — кнопки соцмереж не показуються
  telegram: '',
  viber: '',
  instagram: '',
  facebook: '',
  // Порожньо — на сайті буде «XX»
  years: '',
  staff: '',
  // Google Карти, 28.11.2026: Citroën 4,5 (356), Opel 4,5 (100), Peugeot 4,5 (67), Jeep 4,5 (20), DS 4,7 (15)
  rating: '4,5',
  reviews: '558',
}

export const BRANDS: Brand[] = [
  { slug: 'peugeot', name: 'Peugeot', logo: LOGO('Peugeot-sfn-I3_9.svg'), photo: IMG.peugeot,
    line: 'Сміливий дизайн і кермування, яке хочеться повторювати.', address: 'Аерокосмічний проспект, 106',
    site: 'https://peugeot-kharkov.com.ua/', email: 'info@peugeot-kharkov.com.ua',
    phones: [{ label: 'Автосалон', number: '(067) 007-13-31' }, { label: 'Сервіс', number: '(067) 310-63-33' }],
    weekFrom: 9, weekTo: 18, satFrom: 9, satTo: 16 },
  { slug: 'citroen', name: 'Citroën', logo: LOGO('Citroen-BTqvAFq3.svg'), photo: IMG.citroen,
    line: "Найм'якша підвіска міста і салон, у якому відпочиваєш.", address: 'Аерокосмічний проспект, 106',
    site: 'https://citroen.kharkov.ua/', email: 'info@citroen.kharkov.ua',
    phones: [{ label: 'Автосалон', number: '(067) 310-61-11' }, { label: 'Сервіс', number: '(067) 310-63-33' }],
    weekFrom: 9, weekTo: 18, satFrom: 9, satTo: 16 },
  { slug: 'opel', name: 'Opel', logo: LOGO('Opel-CqLnAsJ_.svg'), photo: IMG.opel,
    line: 'Практичність на кожен день з німецьким характером.', address: 'Аерокосмічний проспект, 314-Б',
    site: 'https://opel-kharkov.com.ua/', email: 'kh@opel-kharkov.com.ua',
    phones: [{ label: 'Продаж', number: '(068) 766-55-77' }, { label: 'Сервіс', number: '(068) 766-55-88' }],
    weekFrom: 9, weekTo: 17, satFrom: 9, satTo: 16 },
  { slug: 'ds', name: 'DS Automobiles', short: 'DS', logo: LOGO('DS-2F7q9Byw.svg'), photo: IMG.ds,
    line: 'Паризька розкіш для тих, хто цінує деталі.', address: 'Аерокосмічний проспект, 314-Б',
    site: 'https://ds.kh.ua/', email: 'ds@ds.kh.ua',
    phones: [{ label: 'Продаж', number: '(068) 766-55-77' }, { label: 'Сервіс', number: '(068) 766-55-88' }],
    weekFrom: 9, weekTo: 17, satFrom: 9, satTo: 16 },
  { slug: 'jeep', name: 'Jeep', logo: LOGO('Jeep-D31DalCU.svg'), photo: IMG.jeep,
    line: 'Свобода їхати туди, де закінчується асфальт.', address: 'Аерокосмічний проспект, 314-Б',
    site: 'https://jeep-kharkiv.com.ua/', email: 'info@jeep-kharkiv.com.ua',
    phones: [{ label: 'Автосалон і сервіс', number: '(067) 006-70-67' }],
    weekFrom: 9, weekTo: 18, satFrom: 9, satTo: 16 },
]

export const FAQ = [
  { q: 'Чи можна купити автомобіль на цьому сайті?', a: 'Модельний ряд, комплектації та ціни розміщені на офіційних сайтах кожного бренду — посилання є на сторінках брендів. Записатися на тест-драйв, сервіс або консультацію можна за телефоном.' },
  { q: 'Скільки триває планове ТО?', a: 'Залежить від моделі та регламенту. Ви можете зачекати в лаунжі з кавою та Wi-Fi або залишити автомобіль і забрати пізніше.' },
  { q: 'Чи обслуговуєте ви автомобілі, куплені в іншого дилера?', a: 'Так. Ми обслуговуємо автомобілі брендів Peugeot, Citroën, Opel, DS та Jeep незалежно від місця покупки.' },
  { q: 'Чи можна оформити кредит без першого внеску?', a: 'Деякі банки-партнери мають такі програми. Зателефонуйте — менеджер підбере актуальні умови саме для вас.' },
  { q: 'Чи є у вас евакуатор?', a: 'Так, у нас власний фірмовий евакуатор: перевезення по Харкову та по всій Україні.' },
]

export const JOBS: Job[] = [
  { title: 'Консультант з продажу', where: 'Peugeot · Citroën', salary: 'від 30 000 ₴', tags: ['Повний день', 'Навчання'] },
  { title: 'Майстер-консультант сервісу', where: 'Opel · DS', salary: 'від 28 000 ₴', tags: ['Повний день', 'Досвід від 1 року'] },
  { title: 'Автослюсар-діагност', where: 'Jeep', salary: 'за домовленістю', tags: ['Повний день', 'Офіційно'] },
]

// ---------- helpers ----------
export const brandShort = (b: Brand) => b.short || b.name
export const getBrand = (slug: string) => BRANDS.find((b) => b.slug === slug)

/** Групує бренди за адресою → автоцентри */
export function buildCenters() {
  const map = new Map<string, Brand[]>()
  for (const b of BRANDS) map.set(b.address, [...(map.get(b.address) ?? []), b])
  return [...map.entries()].map(([address, list]) => ({
    address,
    brands: list.map(brandShort),
    firstBrand: brandShort(list[0]),
    phones: list.flatMap((b) => b.phones.map((p) => ({ brand: brandShort(b), label: p.label, number: p.number }))),
    week: `${list[0].weekFrom}:00–${list[0].weekTo}:00`,
    sat: `${list[0].satFrom}:00–${list[0].satTo}:00`,
    hours: { weekFrom: list[0].weekFrom, weekTo: list[0].weekTo, satFrom: list[0].satFrom, satTo: list[0].satTo },
  }))
}
