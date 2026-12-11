import { useRef, useState } from 'react'
import { ORG } from '../data/site.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Form({ formType, fields, submitLabel = 'Send' }) {
  const empty = Object.fromEntries(fields.map((f) => [f.name, '']))
  const [values, setValues] = useState(empty)
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const formRef = useRef(null)
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT

  function validate() {
    const errs = {}
    fields.forEach((f) => {
      const v = values[f.name].trim()
      if (f.required && !v) errs[f.name] = `${f.label} is required.`
      else if (f.type === 'email' && v && !EMAIL_RE.test(v)) errs[f.name] = 'Enter a valid email address, like name@example.com.'
    })
    if (!consent) errs.consent = 'Please confirm you agree before sending.'
    return errs
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'loading') return
    if (e.target.elements.website.value) return // honeypot: bots fill this hidden field
    const errs = validate()
    setErrors(errs)
    const first = Object.keys(errs)[0]
    if (first) {
      formRef.current.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    if (!endpoint) {
      setStatus('error')
      setMessage(`This form is not connected yet, so nothing was sent. Please email ${ORG.email} directly.`)
      return
    }
    setStatus('loading')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ formType, ...values }),
      })
      if (!res.ok) throw new Error('bad status')
      setStatus('success')
      setValues(empty)
      setConsent(false)
    } catch {
      setStatus('error')
      setMessage(`Your message could not be sent. Please try again, or email ${ORG.email}.`)
    }
  }

  const set = (name) => (e) => setValues({ ...values, [name]: e.target.value })

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => {
        const id = `${formType}-${f.name}`
        const err = errors[f.name]
        const common = {
          id, name: f.name, value: values[f.name], onChange: set(f.name),
          required: f.required, autoComplete: f.auto,
          'aria-invalid': err ? 'true' : undefined,
          'aria-describedby': err ? `${id}-err` : undefined,
        }
        return (
          <div className="field" key={f.name}>
            <label htmlFor={id}>{f.label}{f.required ? '' : ' (optional)'}</label>
            {f.type === 'textarea' ? (
              <textarea rows="5" {...common} />
            ) : f.type === 'select' ? (
              <select {...common}>
                <option value="">Select…</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input type={f.type || 'text'} {...common} />
            )}
            {err && <p className="err" id={`${id}-err`}>{err}</p>}
          </div>
        )
      })}
      <div className="hp" aria-hidden="true">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="field check">
        <input
          id={`${formType}-consent`} name="consent" type="checkbox" checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          aria-invalid={errors.consent ? 'true' : undefined}
          aria-describedby={errors.consent ? `${formType}-consent-err` : undefined}
        />
        <label htmlFor={`${formType}-consent`}>
          I agree that AgriVision may use these details only to reply to my enquiry. I have not included bank, card or ID details.
        </label>
        {errors.consent && <p className="err" id={`${formType}-consent-err`}>{errors.consent}</p>}
      </div>
      <button className="btn primary" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : submitLabel}
      </button>
      <div aria-live="polite">
        {status === 'success' && <p className="notice ok">Thank you. Your message was sent and AgriVision will reply by email.</p>}
        {status === 'error' && <p className="notice bad" role="alert">{message}</p>}
      </div>
    </form>
  )
}
