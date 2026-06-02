import { useState } from 'react'
import { motion } from 'framer-motion'
import { STORE, HOURS } from '../constants'

export default function ContactPage() {
  const [form, setForm]   = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent]   = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in your name, email, and message.')
      return
    }
    setError('')
    setSent(true)
    setForm({ name: '', email: '', phone: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  // Get today's day to highlight current hours
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <div style={{ paddingTop: 70 }}>

      {/* Header */}
      <section className="bg-dark" style={{ padding: '84px 24px 60px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="section-eyebrow-gold">Find Us</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(28px, 4.5vw, 50px)', color: '#fff', marginBottom: 14 }}>Contact Us</h1>
          <p style={{ fontSize: 15.5, color: 'rgba(255,255,255,0.68)', maxWidth: 480, margin: '0 auto' }}>
            We'd love to hear from you! Stop by, give us a call, or send a message below.
          </p>
        </motion.div>
      </section>

      {/* Quick contact bar */}
      <div className="bg-red-grad" style={{ padding: '18px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', alignItems: 'center' }}>
          <a href={`tel:${STORE.phoneRaw}`} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 24, padding: '9px 20px', textDecoration: 'none', fontSize: 13.5, fontWeight: 700, transition: 'background 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}>
            📞 Call Now: {STORE.phone}
          </a>
          <a href={STORE.googleMapsUrl} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 24, padding: '9px 20px', textDecoration: 'none', fontSize: 13.5, fontWeight: 700 }}>
            📍 Get Directions
          </a>
          <a href={STORE.facebook} target="_blank" rel="noopener noreferrer"
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 24, padding: '9px 20px', textDecoration: 'none', fontSize: 13.5, fontWeight: 700 }}>
            📘 Follow on Facebook
          </a>
        </div>
      </div>

      {/* Main content */}
      <section style={{ background: '#fff', padding: '72px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 56, alignItems: 'start' }} className="contact-grid">

          {/* Info panel */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 800, color: '#1a1a1a', marginBottom: 32 }}>Store Information</h2>

            {/* Address */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: '#fff3f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>📍</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', marginBottom: 6 }}>Address</div>
                <div style={{ fontSize: 14, color: '#555', lineHeight: 1.8 }}>
                  {STORE.address}<br />
                  {STORE.city}, {STORE.state} {STORE.zip}<br />
                  United States<br />
                  <em style={{ fontSize: 12.5, color: '#aaa' }}>(Sarabay Plaza)</em>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: '#fff3f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>📞</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', marginBottom: 6 }}>Phone</div>
                <a href={`tel:${STORE.phoneRaw}`} style={{ fontSize: 15, color: '#C8102E', fontWeight: 700, textDecoration: 'none' }}>{STORE.phone}</a>
              </div>
            </div>

            {/* Hours */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 32 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: '#fff3f5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>⏰</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', marginBottom: 10 }}>Store Hours</div>
                {HOURS.map(h => (
                  <div key={h.day} style={{
                    display: 'flex', justifyContent: 'space-between', fontSize: 13.5,
                    marginBottom: 6, gap: 16,
                    fontWeight: h.day === today ? 700 : 400,
                    background: h.day === today ? '#fff3f5' : 'transparent',
                    padding: h.day === today ? '4px 8px' : '4px 0',
                    borderRadius: h.day === today ? 8 : 0,
                    border: h.day === today ? '1px solid #fcc' : 'none',
                  }}>
                    <span style={{ color: h.day === today ? '#C8102E' : '#555' }}>{h.day}</span>
                    <span style={{ color: h.open ? '#2d8a5e' : '#ef4444', fontWeight: h.open ? 700 : 500 }}>{h.hours}</span>
                  </div>
                ))}
                <div style={{ fontSize: 11.5, color: '#aaa', marginTop: 8 }}>* Today ({today}) highlighted</div>
              </div>
            </div>

            {/* Social */}
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', marginBottom: 14 }}>Follow & Connect</div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {[
                  { icon: '📘', label: 'Facebook', href: STORE.facebook },
                  { icon: '📸', label: 'Instagram', href: '#' },
                  { icon: '🎵', label: 'TikTok', href: '#' },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: 7, background: '#fffbf8', border: '1.5px solid #f0e8e0', borderRadius: 12, padding: '9px 15px', fontSize: 13, fontWeight: 600, color: '#333', textDecoration: 'none', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = '#C8102E'; e.currentTarget.style.color = '#C8102E' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#f0e8e0'; e.currentTarget.style.color = '#333' }}>
                    <span style={{ fontSize: 18 }}>{s.icon}</span>{s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            style={{ background: '#fffbf8', border: '1.5px solid #f0e8e0', borderRadius: 24, padding: '40px 36px' }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, fontWeight: 800, color: '#1a1a1a', marginBottom: 8 }}>Send Us a Message</h2>
            <p style={{ fontSize: 13.5, color: '#999', marginBottom: 28 }}>Questions, feedback, or looking for a specific product? We'd love to help!</p>

            {sent && (
              <div style={{ background: '#d4f5e9', border: '1px solid #a0e0c8', borderRadius: 12, padding: '14px 18px', marginBottom: 22, fontSize: 14, color: '#2d8a5e', fontWeight: 600 }}>
                ✅ Message sent! We'll get back to you soon. Salamat! 🇵🇭
              </div>
            )}
            {error && (
              <div style={{ background: '#fff0f0', border: '1px solid #fcc', borderRadius: 12, padding: '12px 16px', marginBottom: 20, fontSize: 13.5, color: '#C8102E', fontWeight: 600 }}>
                ⚠️ {error}
              </div>
            )}

            {[
              { label: 'Full Name *',      key: 'name',    ph: 'Your full name',          type: 'text'  },
              { label: 'Email Address *',  key: 'email',   ph: 'your@email.com',          type: 'email' },
              { label: 'Phone Number',     key: 'phone',   ph: '+1 (xxx) xxx-xxxx',       type: 'tel'   },
            ].map(f => (
              <div key={f.key} style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#333', marginBottom: 7 }}>{f.label}</label>
                <input type={f.type} placeholder={f.ph} value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  className="input-warm" />
              </div>
            ))}

            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontWeight: 700, fontSize: 13, color: '#333', marginBottom: 7 }}>Message *</label>
              <textarea
                placeholder="Ask about a product, give feedback, or just say hello! (Mabuhay!)"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                rows={5}
                className="input-warm"
                style={{ resize: 'vertical' }}
              />
            </div>

            <button onClick={handleSubmit} className="btn-red" style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '15px', borderRadius: 14 }}>
              Send Message →
            </button>
          </motion.div>
        </div>

        <style>{`@media(max-width:820px){.contact-grid{grid-template-columns:1fr !important; gap:36px !important;}}`}</style>
      </section>

      {/* Google Maps */}
      <section className="bg-warmwhite" style={{ padding: '0 24px 72px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div style={{ borderRadius: 24, overflow: 'hidden', border: '1.5px solid #f0e8e0', boxShadow: '0 4px 28px rgba(0,0,0,0.07)' }}>
              <iframe
                title="Kabayan Oriental Market — 6513 14th St W #141, Bradenton, FL 34207"
                src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY&q=Kabayan+Oriental+Market,6513+14th+St+W+%23141,Bradenton,FL+34207&zoom=15`}
                width="100%"
                height="440"
                style={{ border: 'none', display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onError={e => {
                  // Fallback to standard embed if API key fails
                  e.target.src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3527.3!2d-82.5770!3d27.4245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88c31578ef77f0d3%3A0x91b43ea722294514!2sKabayan%20Oriental%20Market!5e0!3m2!1sen!2sus!4v1700000000000"
                }}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center', marginTop: 20 }}>
              <a href={STORE.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-red" style={{ fontSize: 13.5 }}>
                📍 Open in Google Maps
              </a>
              <a href={`tel:${STORE.phoneRaw}`} className="btn-outline" style={{ fontSize: 13.5 }}>
                📞 Call {STORE.phone}
              </a>
              <a href={STORE.facebook} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: 13.5 }}>
                📘 Visit Facebook Page
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
