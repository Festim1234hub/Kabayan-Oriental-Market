import { motion } from 'framer-motion'
import { STORE } from '../constants'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 70 }}>

      {/* Header */}
      <section className="bg-dark" style={{ padding: '84px 24px 72px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ maxWidth: 680, margin: '0 auto' }}>
          <span className="section-eyebrow-gold">Our Story</span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(30px, 4.5vw, 52px)', color: '#fff', marginBottom: 18 }}>
            About Kabayan<br /><span style={{ color: '#D4AF37' }}>Oriental Market</span>
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.68)', lineHeight: 1.75, maxWidth: 540, margin: '0 auto' }}>
            A family business built on love for Filipino culture, authentic food, and community.
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section style={{ background: '#fff', padding: '84px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="two-col">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div variants={fadeUp}>
              <span className="section-eyebrow">Who We Are</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 36px)', color: '#1a1a1a', marginBottom: 22 }}>
                More Than a Grocery Store —<br />We're a Home Away From Home
              </h2>
            </motion.div>
            <motion.p variants={fadeUp} style={{ fontSize: 15, color: '#555', lineHeight: 1.85, marginBottom: 18 }}>
              Kabayan Oriental Market was founded with a simple but powerful dream: to bring the authentic tastes, aromas, and products of the Philippines to the growing Filipino community in Bradenton, Florida. <em>Kabayan</em> — a Filipino word meaning <em>fellow countryman</em> — reflects our deep commitment to serving our community with pride and love.
            </motion.p>
            <motion.p variants={fadeUp} style={{ fontSize: 15, color: '#555', lineHeight: 1.85, marginBottom: 18 }}>
              We understand what it means to be far from home and crave the flavors you grew up with. That's why we carefully source authentic products directly from the Philippines and across Asia — so every visit to our store feels like a piece of home.
            </motion.p>
            <motion.p variants={fadeUp} style={{ fontSize: 15, color: '#555', lineHeight: 1.85, marginBottom: 24 }}>
              Beyond Filipino families, we proudly serve customers from Korea, Japan, China, Vietnam, and beyond — as well as local Floridians curious to explore Asian cuisine. We are a true multicultural grocery experience, located at <strong>Sarabay Plaza</strong> in Bradenton.
            </motion.p>
            <motion.p variants={fadeUp} style={{ fontSize: 15, color: '#555', lineHeight: 1.85 }}>
              The store also offers <strong>balik-bayan box services</strong>, <strong>dried fish from the Philippines</strong>, <strong>fresh hot Filipino dishes</strong>, and <strong>locally baked Filipino breads and desserts</strong> — making us a true one-stop shop for the Filipino community.
            </motion.p>
          </motion.div>

          {/* Feature tiles */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {[
              { icon: '🇵🇭', title: 'Filipino Owned', desc: 'Operated by a dedicated Filipino owner couple' },
              { icon: '🌏', title: 'Multi-Asian', desc: 'Products from 10+ countries across Asia' },
              { icon: '❤️', title: 'Community First', desc: 'Serving the Bradenton & Sarasota Filipino diaspora' },
              { icon: '✅', title: 'Quality Promise', desc: 'Only authentic, quality-checked products' },
              { icon: '📦', title: 'Balik-bayan Box', desc: 'Shipping boxes back to the Philippines' },
              { icon: '🍱', title: 'Fresh Hot Food', desc: 'Daily Filipino dishes made from scratch' },
            ].map((c, i) => (
              <motion.div key={c.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                style={{ background: '#fffbf8', border: '1.5px solid #f0e8e0', borderRadius: 16, padding: '20px 16px' }}>
                <div style={{ fontSize: 30, marginBottom: 9 }}>{c.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: '#1a1a1a', marginBottom: 5 }}>{c.title}</div>
                <div style={{ fontSize: 12, color: '#888', lineHeight: 1.55 }}>{c.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:820px){.two-col{grid-template-columns:1fr !important; gap:36px !important;}}`}</style>
      </section>

      {/* Mission */}
      <section className="bg-warmwhite" style={{ padding: '84px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="section-eyebrow" style={{ display: 'block', textAlign: 'center' }}>Our Mission</span>
            <blockquote style={{
              fontFamily: "'Playfair Display', serif", fontStyle: 'italic',
              fontSize: 'clamp(18px, 2.5vw, 28px)', color: '#1a1a1a', lineHeight: 1.6,
              borderLeft: '5px solid #D4AF37', paddingLeft: 32, textAlign: 'left',
              marginBottom: 56, background: 'rgba(212,175,55,0.05)', padding: '28px 28px 28px 36px', borderRadius: '0 16px 16px 0'
            }}>
              "To serve as the bridge between our customers and the authentic tastes of Asia — providing a welcoming, community-centered shopping experience that honors Filipino culture and brings families together through food."
            </blockquote>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 24 }}>
            {[['500+', 'Authentic Products'], ['10+', 'Asian Countries'], ['5★', 'Community Rating'], ['1', 'Loving Family Team']].map(([num, lbl]) => (
              <motion.div key={lbl} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 44, fontWeight: 800, color: '#C8102E', lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: 13.5, color: '#777', fontWeight: 500, marginTop: 6 }}>{lbl}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: '#fff', padding: '84px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="section-eyebrow" style={{ display: 'block' }}>Our Commitments</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 800, fontSize: 'clamp(24px, 3vw, 36px)', color: '#1a1a1a' }}>What We Stand For</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {[
              { icon: '🏠', title: 'A Home for the Community', body: 'Whether you\'re homesick for Filipino food or exploring Asian cuisine for the first time, Kabayan is your welcoming space. Many of our customers become friends. That\'s exactly how we like it.' },
              { icon: '🌱', title: 'Fresh, Quality Products', body: 'We restock regularly and maintain strict quality standards. From fresh daily produce to authentic imported goods, freshness is non-negotiable. Customers rave about our well-stocked, clean shelves.' },
              { icon: '🤗', title: 'Warm, Personal Service', body: 'Our owner couple is known throughout the community for their friendliness and helpfulness. Need help finding something? They will guide you through every aisle with a smile.' },
            ].map((v, i) => (
              <motion.div key={v.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ display: 'flex', gap: 20, padding: '28px 24px', background: '#fffbf8', borderRadius: 18, border: '1.5px solid #f0e8e0' }}>
                <div style={{ fontSize: 38, flexShrink: 0 }}>{v.icon}</div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: 16, color: '#1a1a1a', marginBottom: 10 }}>{v.title}</h3>
                  <p style={{ fontSize: 14, color: '#666', lineHeight: 1.75 }}>{v.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Store logo full display */}
      <section className="bg-dark" style={{ padding: '64px 24px', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} style={{ maxWidth: 500, margin: '0 auto' }}>
          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 28, padding: '40px 32px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <img src={STORE.logoUrl} alt="Kabayan Oriental Market Official Logo"
              style={{ maxWidth: '100%', height: 'auto', maxHeight: 240, objectFit: 'contain', borderRadius: 16 }}
              onError={e => { e.target.style.display = 'none' }} />
            <div style={{ marginTop: 20, fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: '#fff' }}>Kabayan Oriental Market</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>Sarabay Plaza · Bradenton, FL 34207</div>
          </div>
        </motion.div>
      </section>

    </div>
  )
}
