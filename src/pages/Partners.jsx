import hub from '../assets/hub.jpg'
import Form from '../components/Form.jsx'
import { PageHero, SectionHeading, usePageMeta } from '../components/ui.jsx'

const TYPES = [
  ['Strategic Partnerships', 'Long-term collaboration on shared agricultural development goals.'],
  ['Project Sponsorship', 'Support a specific project or training activity.'],
  ['Funding and Donor Enquiries', 'Grants and donations from development organizations and individuals.'],
  ['Business Collaboration', 'Supply, market access and local business cooperation.'],
  ['Technical Partnerships', 'Expertise, research, tools and training support.'],
  ['Agricultural Investment Enquiries', 'Initial conversations only. See the notice below.'],
]
const FIELDS = [
  { name: 'name', label: 'Full name', required: true, auto: 'name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, auto: 'email' },
  { name: 'organization', label: 'Organization', auto: 'organization' },
  { name: 'phone', label: 'Phone number', type: 'tel', auto: 'tel' },
  { name: 'country', label: 'Country', auto: 'country-name' },
  { name: 'enquiryType', label: 'Enquiry type', type: 'select', required: true, options: TYPES.map((t) => t[0]) },
  { name: 'interest', label: 'Area of interest', required: true },
  { name: 'contribution', label: 'Proposed contribution or resources', type: 'textarea' },
  { name: 'budget', label: 'Estimated budget range', type: 'select', options: ['Under US$1,000', 'US$1,000 to 10,000', 'US$10,000 to 50,000', 'Over US$50,000', 'Not sure yet'] },
  { name: 'message', label: 'Message or proposal', type: 'textarea', required: true },
]

export default function Partners() {
  usePageMeta('Investors & Partners', 'Partner with AgriVision Lesotho: sponsorship, funding, business and technical collaboration.')
  return (
    <>
      <PageHero title="Partner With AgriVision to Grow a Sustainable Future." image={hub}>We welcome conversations with donors, businesses and development organizations who share our commitment to youth-led agricultural development.</PageHero>
      <section className="section">
        <div className="wrap">
          <SectionHeading title="Ways to partner" />
          <div className="grid three">{TYPES.map(([t, d]) => <div className="card pad" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
          <p className="notice note">
            Investment enquiries are exploratory only. AgriVision does not currently offer investment products, and no returns or profits are promised or implied.
          </p>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap narrow">
          <SectionHeading title="Send a partnership enquiry">Please do not include bank, card or identity document details.</SectionHeading>
          <Form formType="partnership" fields={FIELDS} submitLabel="Send enquiry" />
        </div>
      </section>
    </>
  )
}
