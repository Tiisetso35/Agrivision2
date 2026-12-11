import { useEffect, useRef, useState } from 'react'
import { PageHero, usePageMeta } from '../components/ui.jsx'
import { GALLERY } from '../data/gallery.js'
import tomato from '../assets/tomato.jpg'

export default function Gallery() {
  usePageMeta('Gallery', 'Photographs of AgriVision Lesotho\'s projects, events and community activities.')
  const [i, setI] = useState(null)
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (i !== null && !d.open) d.showModal()
    if (i === null && d.open) d.close()
  }, [i])
  const step = (n) => setI((i + n + GALLERY.length) % GALLERY.length)
  const keys = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  return (
    <>
      <PageHero title="Gallery" image={tomato}>A look at AgriVision's projects, events, community activities and organizational work.</PageHero>
      <section className="section">
        <div className="wrap">
          <div className="g-grid">
            {GALLERY.map((g, n) => (
              <button key={n} className="g-item" onClick={() => setI(n)} aria-label={`View larger: ${g.alt}`}>
                <img src={g.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>
      <dialog ref={ref} className="lightbox" aria-label="Photo viewer" onClose={() => setI(null)} onKeyDown={keys}
        onClick={(e) => { if (e.target === ref.current) setI(null) }}>
        {i !== null && (
          <>
            <img src={GALLERY[i].src} alt={GALLERY[i].alt} />
            <div className="lb-bar">
              <button className="btn gold" onClick={() => step(-1)}>Previous</button>
              <button className="btn ghost" onClick={() => setI(null)}>Close</button>
              <button className="btn gold" onClick={() => step(1)}>Next</button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
