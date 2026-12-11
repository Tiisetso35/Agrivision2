import { PageHero, usePageMeta } from '../components/ui.jsx'
import { Empty, ListingCard, dateOrNull } from '../components/Listing.jsx'
import { NOTICES } from '../data/procurement.js'
import { noticeStatus } from '../lib/dates.js'
import { ORG } from '../data/site.js'
import cabbage from '../assets/cabbage.jpg'

export default function Procurement() {
  usePageMeta('Procurement Opportunities', 'Procurement notices and requests for quotations from AgriVision Lesotho.')
  const rows = NOTICES.map((n) => ({ ...n, state: noticeStatus(n) }))
  const open = rows.filter((n) => n.state === 'Open')
  const rest = rows.filter((n) => n.state !== 'Open')
  const card = (n) => (
    <ListingCard key={n.reference || n.title} title={n.title} badge={n.state}
      meta={[['Reference', n.reference], ['Published', dateOrNull(n.published)], ['Closing date', dateOrNull(n.closingDate)]]}
      description={n.description} link={n.link} linkLabel={n.linkLabel} />
  )
  return (
    <>
      <PageHero title="Procurement Opportunities" image={cabbage}>Procurement notices and requests for quotations from AgriVision Lesotho are published on this page.</PageHero>
      <section className="section">
        <div className="wrap">
          <h2>Open notices</h2>
          {open.length ? <div className="grid three">{open.map(card)}</div>
            : <Empty title="No open notices at the moment">Procurement notices will be published here when available. Questions can be sent to <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.</Empty>}
        </div>
      </section>
      {rest.length > 0 && (
        <section className="section alt"><div className="wrap"><h2>Closed and cancelled notices</h2><div className="grid three">{rest.map(card)}</div></div></section>
      )}
    </>
  )
}
