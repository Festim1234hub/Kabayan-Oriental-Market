import { useState } from 'react'
import { motion } from 'framer-motion'
import { ALL_PRODUCTS, PRODUCT_CATS } from '../constants'

export default function ProductsPage() {
  const [search, setSearch]       = useState('')
  const [activeCat, setActiveCat] = useState('All')

  const filtered = ALL_PRODUCTS.filter(p => {
    const matchCat  = activeCat === 'All' || p.cat === activeCat
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.cat.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div style={{ paddingTop: 70 }}>

      {/* Header */}
      <section className="bg-dark" style={{ padding: '84px 24px 60px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="section-eyebrow-gold">Our Selection</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(28px, 4.5vw, 50px)', color: '#fff', marginBottom: 14 }}>Our Products</h1>
          <p style={{ fontSize: 15.5, color: 'rgba(255,255,255,0.68)', maxWidth: 500, margin: '0 auto' }}>
            Authentic Filipino & Asian groceries — fresh, imported, and always restocked.
          </p>
        </motion.div>
      </section>

      {/* Weekly Specials Banner */}
      <div className="bg-gold-grad" style={{ padding: '22px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ fontSize: 26 }}>🏷️</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: '#1a1a1a' }}>Weekly Specials — Limited Time Offers!</div>
            <div style={{ fontSize: 12.5, color: 'rgba(0,0,0,0.62)', marginTop: 2 }}>Discounts on rice, frozen goods, snacks & more. Visit or call for current deals!</div>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['🍚 Rice Deals', '❄️ Frozen Sale', '🍜 Noodle Bundle', '🥭 Filipino Imports'].map(tag => (
              <span key={tag} style={{ background: 'rgba(0,0,0,0.13)', color: '#1a1a1a', borderRadius: 18, padding: '5px 13px', fontSize: 12, fontWeight: 600 }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Search + Filters */}
      <div style={{ background: '#fff', padding: '36px 24px 0', borderBottom: '1px solid #f0e8e0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 22 }}>
            <input
              type="text"
              placeholder="🔍  Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-warm"
              style={{ maxWidth: 460, padding: '13px 20px', borderRadius: 32, fontSize: 14 }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingBottom: 0 }}>
            {PRODUCT_CATS.map(cat => (
              <button key={cat} onClick={() => setActiveCat(cat)}
                style={{
                  border: activeCat === cat ? 'none' : '1.5px solid #e0d0c0',
                  background: activeCat === cat ? '#C8102E' : 'transparent',
                  color: activeCat === cat ? '#fff' : '#555',
                  borderRadius: 24, padding: '8px 18px', fontSize: 12.5, fontWeight: 600,
                  cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Montserrat, sans-serif',
                }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="bg-warmwhite" style={{ padding: '42px 24px 84px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ marginBottom: 18, fontSize: 13, color: '#999', fontWeight: 500 }}>
            {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '72px 0', color: '#aaa' }}>
              <div style={{ fontSize: 44, marginBottom: 14 }}>🔍</div>
              <div style={{ fontSize: 16 }}>No products found. Try a different search or category.</div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 18 }}>
              {filtered.map((p, i) => (
                <motion.div key={p.name}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="card-warm hover-lift"
                  style={{ overflow: 'hidden' }}>
                  <div style={{ background: 'linear-gradient(135deg, #fff3e0, #fce4ec)', padding: '30px 20px', textAlign: 'center', fontSize: 46 }}>
                    {p.emoji}
                  </div>
                  <div style={{ padding: '13px 15px 18px' }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: '#C8102E', letterSpacing: '0.08em', marginBottom: 6, textTransform: 'uppercase' }}>{p.cat}</div>
                    <div style={{ fontWeight: 700, fontSize: 13.5, color: '#1a1a1a', marginBottom: 9, lineHeight: 1.4 }}>{p.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 800, color: '#C8102E' }}>{p.price}</span>
                      <span style={{ fontSize: 10.5, color: '#ccc', fontWeight: 500 }}>In Store</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
