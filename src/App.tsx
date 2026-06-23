import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Navigation } from './components/layout/Navigation'
import { Footer } from './components/layout/Footer'
import { useLenis } from './hooks/useLenis'
import { Home } from './pages/Home'
import { BibleDictionary } from './pages/BibleDictionary'
import { Devotionals } from './pages/Devotionals'
import { Resources } from './pages/Resources'
import { Shop } from './pages/Shop'
import { About } from './pages/About'
import { Contact } from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export function App() {
  useLenis()

  return (
    <>
      <Navigation />
      <ScrollToTop />
      <div style={{ paddingTop: '70px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bible-dictionary" element={<BibleDictionary />} />
          <Route path="/devotionals" element={<Devotionals />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}
