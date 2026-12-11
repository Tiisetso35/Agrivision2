import maize from '../assets/maize.jpg'
import Form from '../components/Form.jsx'
import { PageHero, Placeholder, SectionHeading, usePageMeta } from '../components/ui.jsx'

const FIELDS = [
  { name: 'name', label: 'Full name', required: true, auto: 'name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, auto: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', auto: 'tel' },
  { name: 'organization', label: 'Organization', auto: 'organization' },
  { name: 'interest', label: 'Area of interest', type: 'select', required: true, options: ['Volunteering', 'Community participation', 'Skills sharing', 'Collaboration', 'Other'] },
  { name: 'experience', label: 'Relevant experience', type: 'textarea' },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
]
const WAYS = [
  ['Volunteer', 'Offer your time to support AgriVision activities.'],
  ['Share skills', 'Contribute training, mentoring or technical knowledge.'],
  ['Join the community', 'Take part in youth-led initiatives in your area.'],
]

export default function GetInvolved() {
  usePageMeta('Get Involved', 'Volunteer, share skills or take part in AgriVision Lesotho initiatives.')
  return (
    <>
      <PageHero title="Get Involved" image={maize}>There are many ways to support young people and sustainable agriculture in Lesotho.</PageHero>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Ways to take part" />
          <div className="grid three">{WAYS.map(([t, d]) => <div className="card pad" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
          <Placeholder>confirm which opportunities are currently open, and any requirements.</Placeholder>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap narrow">
          <SectionHeading title="Tell us how you would like to help" />
          <Form formType="participation" fields={FIELDS} submitLabel="Send enquiry" />
        </div>
      </section>
    </>
  )
}
