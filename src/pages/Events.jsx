import { PageHero, usePageMeta } from '../components/ui.jsx'
import { Empty, ListingCard, dateOrNull } from '../components/Listing.jsx'
import { EVENTS } from '../data/events.js'
import { today } from '../lib/dates.js'
import hub from '../assets/hub.jpg'

const card = (e) => (
  <ListingCard key={e.title + e.date} title={e.title} image={e.image} imageAlt={e.imageAlt}
    meta={[['Date', e.endDate ? `${dateOrNull(e.date)} to ${dateOrNull(e.endDate)}` : dateOrNull(e.date)], ['Location', e.location]]}
    description={e.description} link={e.link} linkLabel={e.linkLabel} />
)

export default function Events() {
  usePageMeta('Events', 'Upcoming and past events from AgriVision Lesotho.')
  const upcoming = EVENTS.filter((e) => (e.endDate || e.date) >= today()).sort((a, b) => a.date.localeCompare(b.date))
  const past = EVENTS.filter((e) => (e.endDate || e.date) < today()).sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <PageHero title="Events" image={hub}>Workshops, trainings and community gatherings from AgriVision Lesotho.</PageHero>
      <section className="section">
        <div className="wrap">
          <h2>Upcoming events</h2>
          {upcoming.length ? <div className="grid three">{upcoming.map(card)}</div>
            : <Empty title="No upcoming events right now">New events will be published here as soon as they are confirmed.</Empty>}
        </div>
      </section>
      {past.length > 0 && (
        <section className="section alt"><div className="wrap"><h2>Past events</h2><div className="grid three">{past.map(card)}</div></div></section>
      )}
    </>
  )
}
