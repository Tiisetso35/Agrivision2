import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = `${title} | AgriVision Lesotho`
    let m = document.querySelector('meta[name="description"]')
    if (!m) {
      m = document.createElement('meta')
      m.name = 'description'
      document.head.appendChild(m)
    }
    m.content = description
  }, [title, description])
}

export function Button({ to, href, variant = 'primary', children }) {
  const cls = `btn ${variant}`
  return href ? <a className={cls} href={href}>{children}</a> : <Link className={cls} to={to}>{children}</Link>
}

export function ContactLink({ type, href, label, children }) {
  const external = type === 'whatsapp' || type === 'facebook'
  return (
    <a className={`contact-link ${type}`} href={href} aria-label={label} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        {type === 'phone' ? (
          <path d="M6.6 3.8 9 3.4c.5-.1.9.2 1.1.7l1.2 2.8c.2.4.1.9-.1 1.2l-1.6 1.3c.9 1.8 2.3 3.2 4.1 4.1l1.3-1.6c.3-.3.8-.4 1.2-.2l2.8 1.2c.5.2.8.7.7 1.1l-.4 2.4c-.1.5-.6.9-1.2.9C9.7 17.3 4.7 12.3 4.5 5c0-.6.3-1.1.9-1.2Z" />
        ) : type === 'email' ? (
          <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 7 8 6 8-6" />
          </>
        ) : type === 'facebook' ? (
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.4V10H7v3h2.9v8h3.6Z" fill="currentColor" stroke="none" />
        ) : (
          <>
            <path d="M20.2 11.6a8.6 8.6 0 0 1-12.7 7.5L3 20l1-4.3a8.6 8.6 0 1 1 16.2-4.1Z" />
            <path d="M8.2 7.8c.2-.3.4-.4.7-.4h.5c.2 0 .4.1.5.4l.8 1.7c.1.2.1.4 0 .6l-.6.7c-.2.2-.2.3-.1.5.3.5.8 1.1 1.4 1.6.6.4 1.1.7 1.6.8.2.1.3.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.7 1.6-.5.4-1.1.6-1.9.4-1.1-.3-2.6-.9-4.1-2.3-1.2-1.1-2-2.4-2.2-3.3-.2-.9.1-1.5.3-2.1Z" />
          </>
        )}
      </svg>
      <span>{children}</span>
    </a>
  )
}

export function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="sec-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children && <p className="lead">{children}</p>}
    </div>
  )
}

export function PageHero({ title, image, alt = '', children }) {
  return (
    <section className="hero small">
      <div className="hero-panel">
        <div className="panel-in">
          <h1>{title}</h1>
          <p className="lead">{children}</p>
        </div>
      </div>
    </section>
  )
}

export function Placeholder({ children }) {
  return (
    <p className="placeholder">
      <strong>Content needed from AgriVision:</strong> {children}
    </p>
  )
}

export function ProjectCard({ p }) {
  return (
    <article className="card project">
      <img src={p.image} alt={p.alt} loading="lazy" />
      <div className="card-body">
        <p className="tag">{p.category}</p>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <dl>
          {p.location && (<><dt>Location</dt><dd>{p.location}</dd></>)}
          {p.status && (<><dt>Status</dt><dd>{p.status}</dd></>)}
          {p.supporters && (<><dt>Support</dt><dd>{p.supporters}</dd></>)}
        </dl>
      </div>
    </article>
  )
}
