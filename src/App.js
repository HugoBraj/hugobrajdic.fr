import './App.css';
// HashRouter : les URL sont gérées côté client (ex. hugobrajdic.fr/#/project/1),
// donc rafraîchir une page profonde ne provoque jamais de 404 sur l'hébergeur.
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/navbar/Navbar';
import Hero from './components/hero/Hero';
import Works from './components/works/Works';
import Creations from './components/creations/Creations';
import Favorites from './components/favorites/Favorites';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import ProjectDetail from './components/projects/ProjectDetail';

const NAVBAR_HEIGHT = 68

// Mode « site en travaux » : activé par REACT_APP_MAINTENANCE=true au moment du build
// (voir .env.production). En local, `npm start` affiche toujours le vrai portfolio.
const MAINTENANCE = process.env.REACT_APP_MAINTENANCE === 'true'

/**
 * Fait défiler jusqu'à la section indiquée par le chemin.
 * Les sections ont leur propre chemin (#/works, #/contact…) au lieu d'une
 * ancre dans le hash (#/#works), ce qui évite le double « # » dans l'URL.
 * Les anciens liens en #/#section restent compris.
 */
const ScrollToSection = () => {
  const location = useLocation()

  useEffect(() => {
    const legacyAnchor = location.hash.slice(1)
    const fromPath = location.pathname.split('/')[1]
    const section = legacyAnchor || (fromPath !== 'project' ? fromPath : '')

    if (!section) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return undefined
    }

    // attend le rendu de la page avant de mesurer la position de la section
    const timer = setTimeout(() => {
      const element = document.getElementById(section)
      const top = element ? element.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT : 0
      window.scrollTo({ top, behavior: 'smooth' })
    }, 0)
    return () => clearTimeout(timer)
  }, [location])

  return null
}

const Home = () => (
  <>
    <Hero />
    <Works />
    <Creations />
    <Favorites />
    <About />
    <Contact />
  </>
)

const App = () => {
  return (
    <Router basename="/">
      <ScrollToSection />
      <Navbar minimal={MAINTENANCE} />
      <main className='main'>
        {MAINTENANCE ? (
          // Toutes les adresses mènent à la page « en travaux » : nom, accroche et contact
          <Routes>
            <Route path="*" element={<><Hero wip /><Contact /></>} />
          </Routes>
        ) : (
          <Routes>
            {/* "/" et "/works", "/creations", "/favorites", "/about", "/contact" */}
            <Route path="/:section?" element={<Home />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        )}
      </main>
      <footer className="footer">
        <div className="wrap">Hugo Brajdic · {new Date().getFullYear()}</div>
      </footer>
    </Router>
  )
}

export default App;
