import { Link } from 'react-router-dom'
import { Button, SectionHeading, ProjectCard, usePageMeta } from '../components/ui.jsx'
import { FOCUS, ORG, PROJECTS } from '../data/site.js'

export default function Home() {
  usePageMeta('Home', 'AgriVision Lesotho is a youth-led organization transforming agriculture through innovation, sustainability and community-centred practices.')
  return (
    <>
      <section className="hero home-hero">
        <div className="hero-panel">
          <div className="panel-in">
            <p className="eyebrow">{ORG.tagline}</p>
            <h1>Growing Sustainable Agriculture. Empowering Communities.</h1>
            <p className="lead">Exploring opportunities to strengthen agricultural development, encourage innovation, and support more sustainable futures for communities in Lesotho.</p>
            <div className="actions">
              <Button to="/about">Discover AgriVision</Button>
              <Button to="/projects" variant="ghost">Explore Our Projects</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHeading eyebrow="Who we are" title="A youth-led organization rooted in Lesotho" />
            <p>{ORG.description}</p>
            <Link className="arrow-link" to="/about">Read more about us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <SectionHeading eyebrow="Focus areas" title="What we work on" />
          <div className="grid four">
            {FOCUS.map(([t, d]) => (
              <div className="card pad" key={t}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading eyebrow="Projects" title="Recent work" />
          <div className="grid three">{PROJECTS.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Work with AgriVision</h2>
          <p>Volunteer, collaborate, sponsor a project or start a partnership conversation.</p>
          <div className="actions">
            <Button to="/get-involved" variant="gold">Get involved</Button>
            <Button to="/partners" variant="ghost">Investors &amp; partners</Button>
          </div>
        </div>
      </section>
    </>
  )
}
