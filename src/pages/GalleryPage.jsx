import { motion } from 'framer-motion'
import { GALLERY_ITEMS, STORE } from '../constants'

export default function GalleryPage() {
  return (
    <div style={{ paddingTop: 70 }}>
      <section className="bg-dark" style={{ padding: '84px 24px 60px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="section-eyebrow-gold">See Our Store</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(28px, 4.5vw, 50px)', color: '#fff', marginBottom: 14 }}>Gallery</h1>
          <p style={{ fontSize: 15.5, color: 'rgba(255,255,255,0.68)', maxWidth: 480, margin: '0 auto' }}>
            Take a peek inside Kabayan Oriental Market — a vibrant store full of authentic products at Sarabay Plaza, Bradenton.
          </p>
        </motion.div>
      </section>

      {/* Store Logo Feature */}
      <section style={{ background: '#fff', padding: '64px 24px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ display: 'flex', gap: 32, alignItems: 'center', background: '#fffbf8', border: '1.5px solid #f0e8e0', borderRadius: 24, padding: '40px 36px', marginBottom: 48 }}
            className="feature-banner">
            <div style={{ width: 160, height: 160, borderRadius: 20, overflow: 'hidden', flexShrink: 0, background: '#fff3f5', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1.5px solid #f0e0d0' }}>
              <img src={STORE.logoUrl} alt="Kabayan Oriental Market"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<span style="font-size:56px">🏪</span>' }} />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 28, color: '#1a1a1a', marginBottom: 10 }}>Kabayan Oriental Market</h2>
              <p style={{ fontSize: 15, color: '#666', lineHeight: 1.75, marginBottom: 14, maxWidth: 520 }}>
                Located at <strong>Sarabay Plaza</strong>, our store is clean, well-organized, and stocked with hundreds of authentic Filipino and Asian products. Customers describe it as "a taste of home" right here in Bradenton.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {['Clean & Organized', 'Friendly Staff', 'Weekly Restocking', 'Hot Food Available'].map(tag => (
                  <span key={tag} style={{ background: '#fff3f5', color: '#C8102E', borderRadius: 20, padding: '6px 14px', fontSize: 12, fontWeight: 700 }}>{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
          <style>{`@media(max-width:600px){.feature-banner{flex-direction:column !important; text-align:center !important;}}`}</style>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-warmwhite" style={{ padding: '48px 24px 80px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <span className="section-eyebrow" style={{ display: 'block' }}>Inside the Store</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(22px, 3vw, 34px)', color: '#1a1a1a' }}>Store Sections</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 20 }}>
            {GALLERY_ITEMS.map((item, i) => (
              <motion.div key={item.label}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="hover-lift"
                style={{ borderRadius: 20, overflow: 'hidden', border: '1.5px solid #f0e8e0', boxShadow: '0 2px 12px rgba(0,0,0,0.05)', cursor: 'pointer' }}>
                <div style={{ background: item.bg, height: 210, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 74, position: 'relative' }}>
                  {item.emoji}
                  <div style={{ position: 'absolute', bottom: 12, right: 14, background: 'rgba(255,255,255,0.85)', borderRadius: 10, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#555', backdropFilter: 'blur(4px)' }}>📷 Store Photo</div>
                </div>
                <div style={{ background: '#fff', padding: '14px 18px 18px' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', marginBottom: 3 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: '#aaa', lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-dark"
            style={{ marginTop: 52, borderRadius: 24, padding: '52px 40px', textAlign: 'center' }}>
            <div style={{ fontSize: 42, marginBottom: 16 }}>📸</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 12 }}>Visit Us in Person!</h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.65)', marginBottom: 26, maxWidth: 440, margin: '0 auto 26px' }}>
              Experience the full Kabayan atmosphere — the warm welcome, fresh aromas, and the joy of finding the exact product you've been missing from home.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              {[`📍 ${STORE.fullAddress}`, `📞 ${STORE.phone}`, '⏰ Tue–Sat 9:30AM–7:30PM'].map(info => (
                <div key={info} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 18px', fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>{info}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
