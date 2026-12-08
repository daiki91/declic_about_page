import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import Team from './pages/Team'
import Projects from './pages/Projects'
import Events from './pages/Events'
import EventDetail from './pages/EventDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="equipe" element={<Team />} />
        <Route path="projets" element={<Projects />} />
        <Route path="evenements" element={<Events />} />
        <Route path="evenements/:slug" element={<EventDetail />} />
        <Route path="contact" element={<Contact />} />
        {/* Anciennes URL Wix, pour ne pas casser les liens existants */}
        <Route path="team" element={<Team />} />
        <Route path="copy-of-our-projects-item" element={<Projects />} />
        <Route path="donate" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
