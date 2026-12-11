import type { Metadata } from 'next'

// Превʼю посилань у месенджерах і соцмережах (Telegram, Viber, Facebook, X, LinkedIn).
// Картинки 1200×630 лежать у public/og/ (для новорічної версії — свої, святкові).
// Адреса сайту потрібна повна, тому береться з SITE_ORIGIN і префікса шляху GitHub Pages.

export const SITE_NAME = 'Альфа Авангард'
const ORIGIN = process.env.SITE_ORIGIN || 'https://vladsurkov.github.io'
const BASE = process.env.PAGES_BASE_PATH || ''
export const SITE_URL = `${ORIGIN}${BASE}/`

/** Метадані сторінки разом із превʼю. path — адреса сторінки без префікса, напр. 'brands/jeep/'. */
export function page({ title, ogTitle, description, image, path = '' }: {
  title?: string
  ogTitle: string
  description: string
  image: string
  path?: string
}): Metadata {
  const url = SITE_URL + path
  const img = { url: `${SITE_URL}og/${image}.jpg`, width: 1200, height: 630, alt: ogTitle }
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'uk_UA', siteName: SITE_NAME, url, title: ogTitle, description, images: [img] },
    twitter: { card: 'summary_large_image', title: ogTitle, description, images: [img.url] },
  }
}
