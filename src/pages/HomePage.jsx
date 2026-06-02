import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { STORE, CATEGORIES, BESTSELLERS, REVIEWS, WHY_CHOOSE } from '../constants'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.08 } } }

function StarRating({ n = 5 }) {
  return <span className="stars">{'★'.repeat(n)}{'☆'.repeat(5 - n)}</span>
}

export default function HomePage({ setPage }) {
  const [imgLoaded, setImgLoaded] = useState(false)

  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative',
        background: 'linear-gradient(135deg, #fff9f6 0%, #ffffff 45%, #fffcf0 100%)',
        overflow: 'hidden', paddingTop: 70,
      }}>
        {/* Decorative circles */}
        <div style={{ position: 'absolute', top: -100, right: -100, width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,16,46,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -150, left: -150, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}
          className="hero-grid">

          {/* Left copy */}
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff3f5', border: '1px solid #fcc', borderRadius: 24, padding: '6px 16px', marginBottom: 24, fontSize: 12, fontWeight: 700, color: '#C8102E', letterSpacing: '0.08em' }}>
                ⭐ BRADENTON'S PREMIER ASIAN GROCERY
              </div>
            </motion.div>

            <motion.h1 variants={fadeUp} style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(34px, 4.5vw, 56px)', color: '#1a1a1a', lineHeight: 1.1, marginBottom: 22 }}>
              Your Home for<br />
              <span style={{ color: '#C8102E' }}>Authentic Filipino</span><br />
              & Asian Groceries
            </motion.h1>

            <motion.p variants={fadeUp} style={{ fontSize: 16.5, color: '#555', lineHeight: 1.75, marginBottom: 36, maxWidth: 480 }}>
              Fresh ingredients, traditional flavors, and imported products from the Philippines and across Asia — right here in Bradenton, Florida.
            </motion.p>

            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 40 }}>
              <button onClick={() => go('Products')} className="btn-red" style={{ fontSize: 14, padding: '14px 30px' }}>
                Shop Categories →
              </button>
              <button onClick={() => go('Contact')} className="btn-outline" style={{ fontSize: 14, padding: '13px 28px' }}>
                Visit Our Store
              </button>
            </motion.div>

            {/* Trust signals */}
            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
              {[['🏪', 'Local Filipino-Owned'], ['⭐', '5-Star Rated'], ['🌏', '10+ Countries Sourced']].map(([ic, lb]) => (
                <div key={lb} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: '#666', fontWeight: 500 }}>
                  <span style={{ fontSize: 18 }}>{ic}</span> {lb}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Real store image hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>

            {/* Main blob shape with logo */}
            <div style={{
              width: 'clamp(300px, 42vw, 480px)',
              height: 'clamp(300px, 42vw, 480px)',
              borderRadius: '40% 60% 55% 45% / 45% 40% 60% 55%',
              background: 'linear-gradient(135deg, #fff3e0 0%, #fce4ec 40%, #e8f5e9 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
              boxShadow: '0 20px 80px rgba(200,16,46,0.10)',
            }}>
              <img
                src={STORE.logoUrl}
                alt="Kabayan Oriental Market — Official Store Logo"
                onLoad={() => setImgLoaded(true)}
                style={{
                  width: '75%', height: '75%', objectFit: 'contain',
                  borderRadius: 20,
                  opacity: imgLoaded ? 1 : 0,
                  transition: 'opacity 0.5s ease',
                }}
              />
              {!imgLoaded && (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 8, padding: 40 }}>
                  {['🍜','🥬','🍚','🐟','🥭','🍘','🥥','🧃','🍱'].map((e, i) => (
                    <div key={i} className="anim-float" style={{ width: 56, height: 56, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, boxShadow: '0 3px 12px rgba(0,0,0,0.07)', animationDelay: `${i * 0.2}s` }}>{e}</div>
                  ))}
                </div>
              )}
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
              style={{ position: 'absolute', top: '6%', right: '2%', background: '#C8102E', color: '#fff', borderRadius: 20, padding: '10px 16px', fontSize: 12, fontWeight: 700, boxShadow: '0 4px 20px rgba(200,16,46,0.35)', letterSpacing: '0.04em' }}>
              🛒 500+ Products
            </motion.div>
            <motion.div
              animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut', delay: 0.5 }}
              style={{ position: 'absolute', bottom: '8%', left: '0%', background: '#D4AF37', color: '#1a1a1a', borderRadius: 20, padding: '10px 16px', fontSize: 12, fontWeight: 700, boxShadow: '0 4px 20px rgba(212,175,55,0.4)' }}>
              📍 Bradenton, FL
            </motion.div>
            <motion.div
              animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 1 }}
              style={{ position: 'absolute', top: '35%', right: '-2%', background: '#fff', color: '#1a1a1a', border: '1.5px solid #f0e0d0', borderRadius: 16, padding: '8px 14px', fontSize: 11.5, fontWeight: 700, boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
              🇵🇭 Filipino Owned
            </motion.div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 820px) {
            .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; padding-top: 40px !important; }
          }
        `}</style>
      </section>

      {/* ── CATEGORIES ── */}
      <section style={{ background: '#fff', padding: '90px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-eyebrow">Browse Our Store</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#1a1a1a' }}>Shop by Category</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(188px, 1fr))', gap: 18 }}>
            {CATEGORIES.map((cat, i) => (
              <motion.div key={cat.name}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                onClick={() => go('Products')}
                className="card-warm hover-lift"
                style={{ padding: '24px 18px', cursor: 'pointer', textAlign: 'center' }}>
                <div style={{ fontSize: 34, marginBottom: 12 }}>{cat.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: '#1a1a1a', marginBottom: 5 }}>{cat.name}</div>
                <div style={{ fontSize: 12, color: '#999', lineHeight: 1.5 }}>{cat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="bg-dark" style={{ padding: '90px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-eyebrow-gold">Why Shop With Us</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#fff' }}>The Kabayan Difference</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 24 }}>
            {WHY_CHOOSE.map((f, i) => (
              <motion.div key={f.title}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="card-dark hover-lift"
                style={{ padding: '32px 28px' }}>
                <div style={{ fontSize: 42, marginBottom: 18 }}>{f.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 18, color: '#fff', marginBottom: 12 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.75 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="bg-warmwhite" style={{ padding: '90px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-eyebrow">Customer Favorites</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#1a1a1a' }}>Best Sellers</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 20 }}>
            {BESTSELLERS.map((p, i) => (
              <motion.div key={p.name}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="card-warm hover-lift"
                style={{ overflow: 'hidden' }}>
                <div style={{ background: 'linear-gradient(135deg, #fff3e0, #fce4ec)', padding: '34px 20px', textAlign: 'center', fontSize: 54 }}>
                  {p.emoji}
                </div>
                <div style={{ padding: '16px 18px 22px' }}>
                  <span className="product-tag" style={{ marginBottom: 8, display: 'inline-block' }}>{p.tag}</span>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#1a1a1a', marginBottom: 9, lineHeight: 1.4 }}>{p.name}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 21, fontWeight: 800, color: '#C8102E' }}>{p.price}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REAL CUSTOMER REVIEWS ── */}
      <section style={{ background: '#fff', padding: '90px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 56 }}>
            <span className="section-eyebrow">What People Say</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(26px, 3.5vw, 40px)', color: '#1a1a1a' }}>
              Loved by the Community
            </h2>
            <p style={{ fontSize: 15, color: '#777', marginTop: 10, maxWidth: 460, margin: '10px auto 0' }}>Real reviews from real customers across Google & Yelp.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {REVIEWS.map((r, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ background: '#fffbf8', border: '1.5px solid #f0e8e0', borderRadius: 20, padding: '28px 26px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                  <StarRating n={r.stars} />
                  <span style={{ fontSize: 10.5, background: '#f0f0f0', color: '#888', borderRadius: 8, padding: '3px 9px', fontWeight: 600 }}>{r.source}</span>
                </div>
                <p style={{ fontFamily: "'Lora', serif", fontStyle: 'italic', fontSize: 14.5, color: '#444', lineHeight: 1.75, marginBottom: 20 }}>"{r.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#C8102E', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700 }}>{r.avatar}</div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: '#1a1a1a' }}>{r.name}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-red-grad" style={{ padding: '88px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(255,255,255,0.05) 0%, transparent 55%), radial-gradient(circle at 85% 20%, rgba(212,175,55,0.1) 0%, transparent 50%)', pointerEvents: 'none' }} />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ position: 'relative', maxWidth: 680, margin: '0 auto' }}>
          <div style={{ fontSize: 48, marginBottom: 18 }}>🇵🇭</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, color: '#fff', marginBottom: 16 }}>
            Experience the Taste of Home
          </h2>
          <p style={{ fontSize: 16.5, color: 'rgba(255,255,255,0.82)', lineHeight: 1.7, marginBottom: 38 }}>
            From adobo to pancit, from bagoong to ube — everything you love about Filipino and Asian cooking is waiting for you at Kabayan Oriental Market.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => go('Contact')} className="btn-gold" style={{ fontSize: 15, padding: '15px 36px' }}>
              Visit Kabayan Oriental Market →
            </button>
            <a href={`tel:${STORE.phoneRaw}`} className="btn-outline" style={{ fontSize: 14, borderColor: 'rgba(255,255,255,0.4)', color: '#fff', padding: '14px 28px' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'transparent' }}>
              📞 Call Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
