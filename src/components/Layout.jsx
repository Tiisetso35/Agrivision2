import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ContactLink } from './ui.jsx'
import { FLAT_NAV, NAV, ORG } from '../data/site.js'

function Dropdown({ item }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const away = (e) => { if (!ref.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); ref.current.querySelector('button').focus() } }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [open])
  const active = item.children.some((c) => pathname.startsWith(c.to))
  return (
    <div
      ref={ref}
      className={`dd${open ? ' open' : ''}${active ? ' active' : ''}`}
      onBlur={(e) => { if (!ref.current.contains(e.relatedTarget)) setOpen(false) }}
    >
      <button type="button" aria-expanded={open} aria-controls="dd-opportunities" onClick={() => setOpen(!open)}>
        {item.label}
      </button>
      <ul id="dd-opportunities">
        {item.children.map((c) => (
          <li key={c.to}><NavLink to={c.to}>{c.label}</NavLink></li>
        ))}
      </ul>
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link to="/" className="brand" aria-label="AgriVision Lesotho, home">
          Agrivision Lesotho
        </Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? 'open' : ''}>
          {NAV.map((item) =>
            item.children ? (
              <Dropdown key={item.label} item={item} />
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={item.to === '/contact' ? 'nav-cta' : undefined}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <p className="brand">Agrivision Lesotho</p>
          <p>{ORG.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          {FLAT_NAV.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </nav>
        <div>
          <h2>Contact</h2>
          <p className="contact-options">
            <ContactLink type="phone" href={ORG.phoneHref} label="Call AgriVision Lesotho">{ORG.phone}</ContactLink>
            <ContactLink type="whatsapp" href={ORG.whatsappHref} label="Message AgriVision Lesotho on WhatsApp">WhatsApp</ContactLink>
          </p>
          <p><ContactLink type="email" href={`mailto:${ORG.email}`} label="Email AgriVision Lesotho">{ORG.email}</ContactLink></p>
          <p><ContactLink type="facebook" href={ORG.facebookUrl} label="Visit AgriVision Lesotho on Facebook">{ORG.facebookName}</ContactLink></p>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {ORG.name}. {ORG.tagline}.</p>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} ref={main}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
