import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import OurStory from './pages/OurStory'
import ServiceMenu from './pages/ServiceMenu'
import Book from './pages/Book'
import Contact from './pages/Contact'
import Owner from './pages/Owner'
import OwnerDemo from './pages/OwnerDemo'
import NotFound from './pages/NotFound'
import { brand } from './data'

const pageTitles: Record<string, string> = {
  '/our-story': 'Our Story',
  '/services': 'Service Menu & Prices',
  '/book': 'Book an Appointment',
  '/contact': 'Contact Us',
  '/owner': 'Owner',
  '/owner-demo': 'Owner Demo',
}

/** Scroll to the #hash target after navigating, or to the top of a new page; set the tab title */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // ignore a trailing slash, as the router does
    const path = pathname.replace(/\/+$/, '') || '/'
    const page = path === '/' ? undefined : (pageTitles[path] ?? 'Page not found')
    document.title = page
      ? `${page} | ${brand.name}`
      : `${brand.name} | ${brand.tagline}`
  }, [pathname])
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

/** Above 900px, the 1440px design is scaled down to the width left beside the scrollbar (see index.css) */
function useFitToWindow() {
  useEffect(() => {
    const update = () => {
      const fit = Math.min(1, document.documentElement.clientWidth / 1440)
      document.documentElement.style.setProperty('--fit', String(fit))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
}

export default function App() {
  useFitToWindow()
  return (
    <div className="page">
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/services" element={<ServiceMenu />} />
        <Route path="/book" element={<Book />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/owner" element={<Owner />} />
        <Route path="/owner-demo" element={<OwnerDemo />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}
