import type { NextConfig } from 'next'

// Статичний експорт: `npm run build` створює папку out/ з готовими HTML-файлами,
// які можна викласти на будь-який хостинг (GitHub Pages, Netlify, Vercel, звичайний FTP).
//
// GitHub Pages віддає сайт за адресою https://<акаунт>.github.io/<репозиторій>/,
// тому під час збірки на GitHub підставляється префікс шляху (PAGES_BASE_PATH).
// Локально і на власному домені префікс порожній.
const basePath = process.env.PAGES_BASE_PATH || ''

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  // прибрати значок «N» у кутку під час npm run dev
  devIndicators: false,
}

export default nextConfig
