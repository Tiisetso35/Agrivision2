import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import GetInvolved from './pages/GetInvolved.jsx'
import Partners from './pages/Partners.jsx'
import Contact from './pages/Contact.jsx'
import Team from './pages/Team.jsx'
import Gallery from './pages/Gallery.jsx'
import Events from './pages/Events.jsx'
import Procurement from './pages/Procurement.jsx'
import Jobs from './pages/Jobs.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="get-involved" element={<GetInvolved />} />
        <Route path="partners" element={<Partners />} />
        <Route path="contact" element={<Contact />} />
        <Route path="team" element={<Team />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="events" element={<Events />} />
        <Route path="opportunities/procurement" element={<Procurement />} />
        <Route path="opportunities/jobs" element={<Jobs />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
