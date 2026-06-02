import { STORE, NAV_LINKS, HOURS } from '../constants'

export default function Footer({ setPage }) {
  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <footer style={{ background: '#111111', color: '#fff', padding: '64px 24px 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 40, marginBottom: 52 }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.15)', flexShrink: 0 }}>
                <img src={STORE.logoUrl} alt="Kabayan Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<span style="font-size:20px;display:flex;align-items:center;justify-content:center;height:44px;">🏪</span>' }} />
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 17, color: '#fff', lineHeight: 1.1 }}>Kabayan</div>
                <div style={{ fontSize: 8.5, letterSpacing: '0.2em', color: '#D4AF37', fontWeight: 700, textTransform: 'uppercase' }}>Oriental Market</div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.5)', lineHeight: 1.75 }}>
              Your trusted Filipino & Asian grocery store in Bradenton, FL. Bringing the authentic taste of home to your table.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <a href={STORE.facebook} target="_blank" rel="noopener noreferrer"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, textDecoration: 'none', transition: 'background 0.2s' }}>
                📘
              </a>
              <div style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, cursor: 'pointer' }}>
                📸
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.12em', color: '#D4AF37', marginBottom: 18, textTransform: 'uppercase' }}>Quick Links</div>
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => go(l)}
                style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'Montserrat, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.58)', marginBottom: 11, padding: 0, textAlign: 'left', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.58)'}>
                {l}
              </button>
            ))}
          </div>

          {/* Store Info */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.12em', color: '#D4AF37', marginBottom: 18, textTransform: 'uppercase' }}>Store Info</div>
            <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.58)', lineHeight: 2 }}>
              <div>📍 {STORE.address}</div>
              <div>&nbsp;&nbsp;&nbsp;Bradenton, FL {STORE.zip}</div>
              <div style={{ marginTop: 6 }}>
                <a href={`tel:${STORE.phoneRaw}`} style={{ color: 'rgba(255,255,255,0.58)', textDecoration: 'none' }}>📞 {STORE.phone}</a>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.12em', color: '#D4AF37', marginBottom: 18, textTransform: 'uppercase' }}>Store Hours</div>
            {HOURS.map(h => (
              <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 7, gap: 8 }}>
                <span style={{ color: 'rgba(255,255,255,0.55)', fontWeight: 500 }}>{h.day}</span>
                <span style={{ color: h.open ? '#4ade80' : '#ef4444', fontWeight: h.open ? 600 : 500 }}>{h.hours}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 24, display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.38)' }}>
            © {new Date().getFullYear()} Kabayan Oriental Market · All rights reserved.
          </div>
          <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.25)', textAlign: 'right' }}>
            Filipino Grocery Bradenton FL · Asian Market FL · Oriental Market Florida
          </div>
        </div>
      </div>
    </footer>
  )
}
