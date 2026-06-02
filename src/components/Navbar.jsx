import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { STORE, NAV_LINKS } from '../constants'

export default function Navbar({ page, setPage }) {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (p) => { setPage(p); setMobileOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.90)',
      backdropFilter: 'blur(14px)',
      borderBottom: scrolled ? '1px solid #f0e0d0' : '1px solid transparent',
      boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.07)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>

        {/* Logo */}
        <button onClick={() => go('Home')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, padding: 0 }}>
          <div style={{
            width: 44, height: 44, borderRadius: '50%', overflow: 'hidden',
            border: '2px solid #f0e0d0', flexShrink: 0,
            background: '#fff3f5',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <img
              src={STORE.logoUrl}
              alt="Kabayan Oriental Market Logo"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<span style="font-size:22px">🏪</span>' }}
            />
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 17, color: '#1a1a1a', lineHeight: 1.1 }}>Kabayan</div>
            <div style={{ fontFamily: 'Montserrat, sans-serif', fontSize: 9, letterSpacing: '0.2em', color: '#C8102E', fontWeight: 700, textTransform: 'uppercase' }}>Oriental Market</div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="desktop-nav-hide">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => go(l)} className={`nav-link ${page === l ? 'nav-active' : ''}`}
              style={{ color: page === l ? '#C8102E' : '#444', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontWeight: 500, fontSize: 13.5, padding: '8px 14px', borderRadius: 8, transition: 'color 0.2s', position: 'relative' }}>
              {l}
            </button>
          ))}
          <a href={`tel:${STORE.phoneRaw}`} style={{ marginLeft: 10, textDecoration: 'none' }} className="btn-red" onClick={e => { e.preventDefault(); go('Contact') }}>
            📍 Visit Us
          </a>
        </nav>

        {/* Hamburger */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="hamburger-show"
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, display: 'none' }}
          aria-label="Toggle menu">
          <div style={{ width: 24, height: 2, background: '#333', borderRadius: 2, marginBottom: 5, transition: 'all 0.3s', transform: mobileOpen ? 'rotate(45deg) translate(5px,5px)' : '' }} />
          <div style={{ width: 24, height: 2, background: '#333', borderRadius: 2, marginBottom: 5, transition: 'all 0.3s', opacity: mobileOpen ? 0 : 1 }} />
          <div style={{ width: 24, height: 2, background: '#333', borderRadius: 2, transition: 'all 0.3s', transform: mobileOpen ? 'rotate(-45deg) translate(5px,-5px)' : '' }} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{ overflow: 'hidden', background: '#fff', borderTop: '1px solid #f0e0d0' }}>
            <div style={{ padding: '12px 0 20px' }}>
              {NAV_LINKS.map(l => (
                <button key={l} onClick={() => go(l)}
                  style={{ display: 'block', width: '100%', background: page === l ? '#fff5f5' : 'none', border: 'none', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontWeight: page === l ? 700 : 500, fontSize: 15, color: page === l ? '#C8102E' : '#333', padding: '13px 28px', textAlign: 'left' }}>
                  {l}
                </button>
              ))}
              <div style={{ padding: '8px 24px' }}>
                <a href={`tel:${STORE.phoneRaw}`} className="btn-red" style={{ justifyContent: 'center', fontSize: 13 }}>
                  📞 {STORE.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 820px) {
          .desktop-nav-hide { display: none !important; }
          .hamburger-show { display: block !important; }
        }
      `}</style>
    </header>
  )
}
