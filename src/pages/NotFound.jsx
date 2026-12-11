import { Button, usePageMeta } from '../components/ui.jsx'

export default function NotFound() {
  usePageMeta('Page not found', 'This page could not be found.')
  return (
    <section className="section">
      <div className="wrap narrow center">
        <h1>Page not found</h1>
        <p className="lead">The page you are looking for does not exist or has moved.</p>
        <div className="actions"><Button to="/">Back to home</Button></div>
      </div>
    </section>
  )
}
