import tomato from '../assets/tomato.jpg'
import { Button, PageHero, ProjectCard, usePageMeta } from '../components/ui.jsx'
import { PROJECTS } from '../data/site.js'

export default function Projects() {
  usePageMeta('Projects', 'Projects and initiatives by AgriVision Lesotho in youth livelihoods, nutrition and leadership.')
  return (
    <>
      <PageHero title="Our Projects" image={tomato}>Initiatives that help young people build livelihoods and strengthen food security. More will be added as they are confirmed.</PageHero>
      <section className="section">
        <div className="wrap">
          {PROJECTS.length ? (
            <div className="grid three">{PROJECTS.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
          ) : (
            <p className="placeholder">Projects will be published here soon.</p>
          )}
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap"><h2>Support our projects</h2><div className="actions"><Button to="/partners" variant="gold">Partner with us</Button></div></div>
      </section>
    </>
  )
}
