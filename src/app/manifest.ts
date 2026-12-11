import type { MetadataRoute } from 'next'

// Значок і назва, коли сайт додають на головний екран телефона або в закладки.
export const dynamic = 'force-static'

const BASE = process.env.PAGES_BASE_PATH || ''

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Альфа Авангард — офіційний дилер Stellantis у Харкові',
    short_name: 'Альфа Авангард',
    description: 'Peugeot, Citroën, Opel, DS і Jeep у Харкові.',
    start_url: `${BASE}/`,
    display: 'browser',
    background_color: '#ecede8',
    theme_color: '#ecede8',
    icons: [
      { src: `${BASE}/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${BASE}/icon-512.png`, sizes: '512x512', type: 'image/png' },
    ],
  }
}
