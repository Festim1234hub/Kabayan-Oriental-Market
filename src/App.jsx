import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ProductsPage from './pages/ProductsPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [page, setPage] = useState('Home')

  // Update document title on page change
  useEffect(() => {
    const titles = {
      Home:     'Kabayan Oriental Market | Filipino & Asian Grocery – Bradenton, FL',
      About:    'About Us | Kabayan Oriental Market – Bradenton, FL',
      Products: 'Our Products | Kabayan Oriental Market – Bradenton, FL',
      Gallery:  'Gallery | Kabayan Oriental Market – Bradenton, FL',
      Contact:  'Contact Us | Kabayan Oriental Market – Bradenton, FL',
    }
    document.title = titles[page] || titles.Home
  }, [page])

  const renderPage = () => {
    switch (page) {
      case 'Home':     return <HomePage setPage={setPage} />
      case 'About':    return <AboutPage />
      case 'Products': return <ProductsPage />
      case 'Gallery':  return <GalleryPage />
      case 'Contact':  return <ContactPage />
      default:         return <HomePage setPage={setPage} />
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar page={page} setPage={setPage} />
      <main style={{ flex: 1 }}>
        {renderPage()}
      </main>
      <Footer setPage={setPage} />
    </div>
  )
}
