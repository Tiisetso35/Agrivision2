import { PageHero, usePageMeta } from '../components/ui.jsx'
import { Empty, ListingCard, dateOrNull } from '../components/Listing.jsx'
import { VACANCIES } from '../data/jobs.js'
import { noticeStatus } from '../lib/dates.js'
import { ORG } from '../data/site.js'
import maize from '../assets/maize.jpg'

export default function Jobs() {
  usePageMeta('Job Opportunities', 'Current vacancies and recruitment notices from AgriVision Lesotho.')
  const rows = VACANCIES.map((v) => ({ ...v, state: noticeStatus(v) }))
  const open = rows.filter((v) => v.state === 'Open')
  const rest = rows.filter((v) => v.state !== 'Open')
  const card = (v) => (
    <ListingCard key={v.title + v.published} title={v.title} badge={v.state}
      meta={[['Location', v.location], ['Type', v.type], ['Published', dateOrNull(v.published)], ['Deadline', dateOrNull(v.closingDate)]]}
      description={v.description} extra={v.apply} link={v.link} linkLabel={v.linkLabel} />
  )
  return (
    <>
      <PageHero title="Job Opportunities" image={maize}>Recruitment notices from AgriVision Lesotho will be published here, together with how to apply.</PageHero>
      <section className="section">
        <div className="wrap">
          <h2>Open positions</h2>
          {open.length ? <div className="grid three">{open.map(card)}</div>
            : <Empty title="No vacancies at the moment">Job opportunities will be published here when available. You can also write to <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.</Empty>}
        </div>
      </section>
      {rest.length > 0 && (
        <section className="section alt"><div className="wrap"><h2>Closed positions</h2><div className="grid three">{rest.map(card)}</div></div></section>
      )}
    </>
  )
}
