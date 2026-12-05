import Link from 'next/link'
import { PHOTOS } from '@/content/photos'
import { PageHead } from '@/components/Cards'

export default function NotFound() {
  return (
    <>
      <PageHead crumb="404" title="Такої сторінки немає" text="Можливо, її перемістили або видалили." photo={PHOTOS.notFound.header} />
      <section className="sec" style={{ paddingTop: 14 }}><div className="wrap"><Link className="btn btn-ink" href="/">На головну</Link></div></section>
    </>
  )
}
