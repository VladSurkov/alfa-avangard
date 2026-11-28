import type { Metadata } from 'next'
import { IMG } from '@/content/site'
import { JOBS } from '@/content/data'
import { PageHead } from '@/components/Cards'
import { CallButton } from '@/components/Call'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = { title: 'Вакансії', description: 'Робота в автоцентрах Альфа Авангард у Харкові.' }

export default function CareersPage() {
  const jobs = JOBS
  return (
    <>
      <PageHead crumb="Вакансії" title="Робота мрії — з запахом нового авто" text="Офіційне працевлаштування, навчання за стандартами Stellantis і команда, з якою приємно працювати." img={IMG.sales} />
      <section className="sec" style={{ paddingTop: 14 }}>
        <div className="wrap jobs">
          {jobs.length === 0 && <div className="tile empty-tile"><p>Зараз відкритих вакансій немає. Надішліть резюме — ми зв&apos;яжемося, щойно з&apos;явиться місце.</p></div>}
          {jobs.map((j, i) => {
            const hl = i === 0
            return (
              <div key={j.title} className={`tile job ${hl ? 'lime' : ''}`}>
                <div className="ico"><Icon name="briefcase" /></div>
                <div>
                  <h3>{j.title}</h3>
                  <div className="meta">
                    {j.where && <span className={`chip ${hl ? 'ink' : ''}`}>{j.where}</span>}
                    {j.tags.map((t) => <span key={t} className={`chip ${hl ? 'ink' : ''}`}>{t}</span>)}
                  </div>
                </div>
                {j.salary && <div className="pay">{j.salary}</div>}
                <CallButton className={`btn ${hl ? 'btn-ink' : 'btn-lime'}`}><Icon name="phone" /> Відгукнутися</CallButton>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
