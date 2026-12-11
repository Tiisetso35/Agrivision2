import cabbage from '../assets/cabbage.jpg'
import Form from '../components/Form.jsx'
import { ContactLink, PageHero, Placeholder, usePageMeta } from '../components/ui.jsx'
import { ORG } from '../data/site.js'

const FIELDS = [
  { name: 'name', label: 'Full name', required: true, auto: 'name' },
  { name: 'email', label: 'Email address', type: 'email', required: true, auto: 'email' },
  { name: 'phone', label: 'Phone number (optional)', type: 'tel', auto: 'tel' },
  { name: 'organization', label: 'Organization (optional)', auto: 'organization' },
  { name: 'interest', label: 'Area of interest', type: 'select', required: true, options: ['Volunteer', 'Partnership', 'Sponsorship', 'Donation', 'Employment', 'Procurement', 'General enquiry'] },
  { name: 'experience', label: 'Relevant experience (optional)', type: 'textarea', auto: 'organization-title' },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
]

export default function Contact() {
  usePageMeta('Contact Us', 'Contact AgriVision Lesotho by phone, WhatsApp, email or through our contact form.')
  return (
    <>
      <PageHero title="Contact Us" image={cabbage}>Questions, ideas or want to work together? We would love to hear from you.</PageHero>
      <section className="section">
        <div className="wrap two">
          <div>
            <h2>Our details</h2>
            <p><strong>Phone and WhatsApp:</strong></p>
            <div className="contact-options">
              <ContactLink type="phone" href={ORG.phoneHref} label="Call AgriVision Lesotho">{ORG.phone}</ContactLink>
              <ContactLink type="whatsapp" href={ORG.whatsappHref} label="Message AgriVision Lesotho on WhatsApp">WhatsApp</ContactLink>
            </div>
            <p><strong>Email:</strong></p>
            <ContactLink type="email" href={`mailto:${ORG.email}`} label="Email AgriVision Lesotho">{ORG.email}</ContactLink>
            <p><strong>Social:</strong> <ContactLink type="facebook" href={ORG.facebookUrl} label="Visit AgriVision Lesotho on Facebook">{ORG.facebookName}</ContactLink></p>
            {!ORG.address && <Placeholder>public address and office hours (a map will be added once approved).</Placeholder>}
          </div>
          <div>
            <h2>Send a message</h2>
            <Form formType="contact" fields={FIELDS} submitLabel="Send message" />
          </div>
        </div>
      </section>
    </>
  )
}
