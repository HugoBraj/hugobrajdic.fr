import './App.css';
// use HashRouter so that refreshing or manually entering a nested path
// does not trigger a server 404. The hash-based URLs are entirely
// handled client-side and never sent to the server.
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

// Component to handle scroll to anchor after navigation
const ScrollToAnchor = () => {
  const location = useLocation()

  useEffect(() => {
    // location.hash may contain the router path when using HashRouter
    // (e.g. "#/project/1" or "#/project/1#section"). We only want the
    // part after the final '#' if it doesn't look like a path.
    const rawHash = location.hash.slice(1) // strip leading '#'

    // split on additional '#' characters and take last segment
    const parts = rawHash.split('#')
    const anchor = parts[parts.length - 1]

    // if anchor is empty or looks like a path (starts with '/'), treat as
    // no anchor and just scroll to top
    if (anchor && !anchor.startsWith('/')) {
      // wait for DOM to render, then scroll to element
      setTimeout(() => {
        const element = document.getElementById(anchor)
        if (element) {
          const elementPosition = element.getBoundingClientRect().top + window.scrollY
          window.scrollTo({
            top: elementPosition - NAVBAR_HEIGHT,
            behavior: 'smooth'
          })
        }
      }, 0)
    } else {
      // Scroll to top if no valid anchor
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location])

  return null
}

// Filtre partagé par tous les contours « .sketch »
const SketchFilter = () => (
  <svg className="svg-defs" aria-hidden="true" focusable="false">
    <filter id="rough">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
      <feDisplacementMap in="SourceGraphic" scale="3.5" />
    </filter>
  </svg>
)

const App = () => {
  return (
    <Router basename="/">
      <SketchFilter />
      <ScrollToAnchor />
      <Navbar />
      <main className='main'>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Works />
                <Creations />
                <Favorites />
                <About />
                <Contact />
              </>
            }
          />
          <Route path="/project/:id" element={<ProjectDetail />} />
        </Routes>
      </main>
      <footer className="footer">
        <div className="wrap">Hugo Brajdic · {new Date().getFullYear()}</div>
      </footer>
    </Router>
  )
}

export default App;
