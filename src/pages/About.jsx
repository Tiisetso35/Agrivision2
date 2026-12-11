import { Button, PageHero, Placeholder, SectionHeading, usePageMeta } from '../components/ui.jsx'
import { ORG } from '../data/site.js'

const OBJECTIVES = [
  'Build a resilient generation of young leaders, inclusive of all abilities.',
  'Transform agriculture through innovation, sustainability and community-centred practices.',
  'Empower young people, women, adolescent girls and persons with disabilities to take their place in agriculture and agrifood systems.',
  'Advance nutrition, food security and climate-smart agriculture.',
]
const VALUES = ['Integrity and accountability', 'Youth leadership', 'Gender equality and inclusion', 'Sustainability', 'Community participation', 'Innovation', 'Partnership']

export default function About() {
  usePageMeta('About Us', 'Learn about AgriVision Lesotho: a youth-led organization working on agriculture, nutrition and youth leadership.')
  return (
    <>
      <PageHero title="About AgriVision">{ORG.tagline}. Youth-led, inclusive and community-centred.</PageHero>
      <section className="section">
        <div className="wrap split">
          <div>
            <SectionHeading title="Who we are" />
            <p>AgriVision Lesotho is a youth-led, non-governmental and non-profit organization established to respond to the urgent and interconnected challenges facing Lesotho’s agrifood systems.</p>
            <p>We work to empower young people, women, adolescent girls and persons with disabilities so they can take their rightful place in agriculture and agrifood systems.</p>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap two">
          <div><SectionHeading title="Our background" /><Placeholder>founding year, registration status and organizational history.</Placeholder></div>
          <div>
            <SectionHeading title="Vision" />
            <p>To build a resilient generation of leaders, inclusive of all abilities, committed to transforming agrifood systems in Lesotho and beyond through innovation, sustainability, and community-centered practices.</p>
            <SectionHeading title="Mission" />
            <p>To empower young people, women, marginalized groups and persons with disabilities through sustainable agriculture, nutrition, innovation, advocacy, and leadership opportunities while promoting climate resilience, improved livelihoods, food security, and inclusive development in Lesotho and beyond.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap two">
          <div>
            <SectionHeading title="Objectives" />
            <ul className="ticks">{OBJECTIVES.map((o) => <li key={o}>{o}</li>)}</ul>
          </div>
          <div>
            <SectionHeading title="Our approach" />
            <p>Young people are placed at the centre of development, not only as recipients but as innovators and change-makers. Training, community partnerships and practical livelihoods connect knowledge to action.</p>
            <SectionHeading title="Values" />
            <div className="chips">{VALUES.map((v) => <span key={v}>{v}</span>)}</div>
            <p style={{ marginTop: 16 }}>These values are reflected in transparent governance, inclusive programming, and a results-oriented culture.</p>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="wrap"><h2>Join the work</h2><div className="actions"><Button to="/get-involved" variant="gold">Get involved</Button></div></div>
      </section>
    </>
  )
}
