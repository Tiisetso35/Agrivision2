import { PageHero, usePageMeta } from '../components/ui.jsx'
import { Empty } from '../components/Listing.jsx'
import { TEAM } from '../data/team.js'
import team from '../assets/team.jpg'

export default function Team() {
  usePageMeta('Our Team', 'Meet the people working toward AgriVision Lesotho\'s mission.')
  return (
    <>
      <PageHero title="Our Team" image={team}>The people working toward AgriVision's mission of youth-led, inclusive agricultural development in Lesotho.</PageHero>
      <section className="section">
        <div className="wrap">
          {TEAM.length ? (
            <div className="grid three">
              {TEAM.map((m) => (
                <article className="card person" key={m.name}>
                  {m.photo && <img src={m.photo} alt={m.photoAlt || `Portrait of ${m.name}`} loading="lazy" />}
                  <div className="card-body">
                    <h3>{m.name}</h3>
                    <p className="tag">{m.role}</p>
                    {m.project && <p className="person-project"><strong>Project:</strong> {m.project}</p>}
                    {m.bio && <p>{m.bio}</p>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <Empty title="Team profiles are coming soon">Names, roles and biographies will be published here once AgriVision has confirmed them.</Empty>
          )}
        </div>
      </section>
    </>
  )
}
