import type { Metadata } from 'next'
import { IMG } from '@/content/site'
import { BRANDS, brandShort, newsSorted } from '@/content/data'
import { PageHead } from '@/components/Cards'
import { NewsFilter } from '@/components/NewsFilter'

export const metadata: Metadata = { title: 'Новини та акції', description: 'Події, спецпропозиції та новини автоцентрів Альфа Авангард.' }

export default function NewsPage() {
  const filters: [string, string][] = [['all', 'Усі'], ['promo', 'Акції'], ['news', 'Новини'], ...BRANDS.map((b) => [b.slug, brandShort(b)] as [string, string])]
  return (
    <>
      <PageHead crumb="Новини" title="Новини та акції" text="Події, спецпропозиції та корисні поради від команди Альфа Авангард." img={IMG.road} />
      <section className="sec" style={{ paddingTop: 24 }}>
        <div className="wrap"><NewsFilter items={newsSorted()} filters={filters} /></div>
      </section>
    </>
  )
}
