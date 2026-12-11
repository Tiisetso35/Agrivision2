import { fmt } from '../lib/dates.js'

export function Empty({ title, children }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  )
}

// Generic card for notices, vacancies and events. `meta` is a list of [label, value] pairs; empty values are skipped.
export function ListingCard({ title, badge, meta = [], description, image, imageAlt = '', extra, link, linkLabel }) {
  return (
    <article className="nc">
      {image && <img src={image} alt={imageAlt} loading="lazy" />}
      <div className="nc-body">
        {badge && <span className={`badge ${badge.toLowerCase()}`}>{badge}</span>}
        <h3>{title}</h3>
        <dl>
          {meta.filter(([, v]) => v).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
        {description && <p>{description}</p>}
        {extra && <p><strong>How to apply:</strong> {extra}</p>}
        {link && <a className="arrow-link" href={link} target="_blank" rel="noopener noreferrer">{linkLabel || 'More information'} <span aria-hidden="true">→</span></a>}
      </div>
    </article>
  )
}

export const dateOrNull = (d) => (d ? fmt(d) : null)
