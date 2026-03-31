"use client"
import Link from 'next/link'

const WHATSAPP = 'https://wa.me/919166156249?text=' + encodeURIComponent("Hi FreshDrop! I'd like to know more about your services.")

export default function ServicesPage() {
  return (
    <>
      {/* HERO */}
      <section style={{
        paddingTop: 140, paddingBottom: 80,
        background: 'linear-gradient(180deg, #f5f5f0 0%, #fafaf8 100%)',
        textAlign: 'center',
      }}>
        <div className="container">
          <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>What We Offer</p>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-0.025em',
            color: '#0a0a0a', marginBottom: 20, lineHeight: 1.05,
          }}>
            Every service your<br />
            <em style={{ fontStyle: 'italic', color: '#e8a020' }}>wardrobe deserves</em>
          </h1>
          <p style={{ fontSize: 18, color: '#5a5a56', maxWidth: 480, margin: '0 auto', fontWeight: 300, lineHeight: 1.7 }}>
            Transparent pricing. No hidden charges. Every order handled separately — always.
          </p>
        </div>
      </section>

      {/* MAIN SERVICES */}
      <section style={{ padding: '80px 0', background: '#fafaf8' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              {
                label: 'Wash & Fold',
                price: '₹50',
                unit: 'per kg',
                tag: 'Most Popular',
                tagColor: '#e8a020',
                desc: 'Machine washed at the right temperature for your fabric type, dried completely, and returned neatly folded and packed.',
                includes: ['Sorted by fabric type', 'Dried & folded', 'Packed in a sealed bag', 'Returned in 24 hours'],
                bg: '#0a0a0a', textColor: '#fafaf8',
              },
              {
                label: 'Dry Clean',
                price: '₹150',
                unit: 'per piece',
                tag: 'Premium Care',
                tagColor: '#5340c0',
                desc: 'Professional solvent-based cleaning for delicate, formal, and premium garments that can\'t go in a washing machine.',
                includes: ['Suits, sarees, sherwani', 'Woollen & silk items', 'Spot treatment included', 'Pressed & hung'],
                bg: '#fafaf8', textColor: '#0a0a0a',
              },
              {
                label: 'Iron Only',
                price: '₹15',
                unit: 'per piece',
                tag: null,
                desc: 'Send us your clothes and get them back crisp and wrinkle-free. Perfect for office wear, formals, and school uniforms.',
                includes: ['Steam ironing', 'Heavy starching on request', 'Shirts, trousers, kurtas', 'Returned on hangers'],
                bg: '#fafaf8', textColor: '#0a0a0a',
              },
              {
                label: 'Wash + Iron',
                price: '₹65',
                unit: 'per kg',
                tag: 'Best Value',
                tagColor: '#1a8a5a',
                desc: 'The complete package — washed, fully dried, and returned perfectly ironed. Ready to wear straight from the bag.',
                includes: ['Everything in Wash & Fold', 'Steam ironed per piece', 'Shirts on hangers', 'Folded items bagged'],
                bg: '#fafaf8', textColor: '#0a0a0a',
              },
            ].map((s) => (
              <div key={s.label} style={{
                background: s.bg,
                border: s.bg === '#fafaf8' ? '1px solid #e8e8e5' : 'none',
                borderRadius: 24, padding: '40px 36px',
                transition: 'transform 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'}
              >
                {s.tag && (
                  <span style={{
                    display: 'inline-block', fontSize: 11, fontWeight: 600,
                    color: s.tagColor, background: s.tagColor + '18',
                    padding: '3px 12px', borderRadius: 100, marginBottom: 20,
                    letterSpacing: '0.06em', textTransform: 'uppercase',
                  }}>{s.tag}</span>
                )}
                <h2 style={{
                  fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                  fontSize: 28, color: s.textColor, marginBottom: 8,
                }}>{s.label}</h2>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 20 }}>
                  <span style={{ fontSize: 36, fontWeight: 600, color: s.textColor }}>{s.price}</span>
                  <span style={{ fontSize: 15, color: s.textColor, opacity: 0.6 }}>{s.unit}</span>
                </div>
                <p style={{ fontSize: 15, color: s.textColor, opacity: 0.7, lineHeight: 1.7, marginBottom: 24 }}>{s.desc}</p>
                <div style={{ borderTop: `1px solid ${s.bg === '#0a0a0a' ? '#222' : '#e8e8e5'}`, paddingTop: 20 }}>
                  {s.includes.map(i => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="6.5" stroke={s.bg === '#0a0a0a' ? '#e8a020' : '#1a8a5a'} strokeWidth="1"/>
                        <path d="M4 7l2 2 4-4" stroke={s.bg === '#0a0a0a' ? '#e8a020' : '#1a8a5a'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span style={{ fontSize: 14, color: s.textColor, opacity: 0.75 }}>{i}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPRESS + SUBSCRIPTION */}
      <section style={{ padding: '80px 0', background: '#f5f5f0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.025em' }}>
              More ways to stay fresh
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>

            {/* Express */}
            <div style={{
              background: '#fff', border: '1px solid #e8e8e5',
              borderRadius: 24, padding: '40px 36px',
              display: 'flex', flexDirection: 'column', gap: 16,
            }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#fef2f2', border: '1px solid #fca5a5',
                borderRadius: 100, padding: '4px 14px', width: 'fit-content',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#dc2626', display: 'inline-block' }}></span>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#dc2626', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Express</span>
              </div>
              <h3 style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontSize: 26, color: '#0a0a0a' }}>Same-day / Express</h3>
              <p style={{ fontSize: 15, color: '#5a5a56', lineHeight: 1.7 }}>Booked before 10am, delivered by 8pm the same day. ₹30 express surcharge on top of service price. Available daily.</p>
              <Link href="/book?service=express" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#0a0a0a', color: '#fafaf8',
                padding: '12px 24px', borderRadius: 100,
                fontSize: 14, fontWeight: 500, width: 'fit-content', marginTop: 8,
              }}>
                Book Express →
              </Link>
            </div>

            {/* Subscription */}
            <div style={{
              background: '#0a0a0a', borderRadius: 24, padding: '40px 36px',
              display: 'flex', flexDirection: 'column', gap: 16,
            }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'rgba(232,160,32,0.15)', border: '1px solid rgba(232,160,32,0.3)',
                borderRadius: 100, padding: '4px 14px', width: 'fit-content',
              }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: '#e8a020', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Monthly Plan</span>
              </div>
              <h3 style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontSize: 26, color: '#fafaf8' }}>₹499 / month</h3>
              <p style={{ fontSize: 15, color: '#888', lineHeight: 1.7 }}>10kg per week. Fixed pickup day and time. Priority scheduling. Perfect for working professionals and students.</p>
              <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: 16 }}>
                {['Weekly 10kg wash & fold', 'Fixed pickup slot', 'Priority support on WhatsApp', 'Pause anytime, no lock-in'].map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="6.5" stroke="#e8a020" strokeWidth="1"/>
                      <path d="M4 7l2 2 4-4" stroke="#e8a020" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span style={{ fontSize: 14, color: '#aaa' }}>{f}</span>
                  </div>
                ))}
              </div>
              <Link href="/book?service=subscription" style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#e8a020', color: '#0a0a0a',
                padding: '12px 24px', borderRadius: 100,
                fontSize: 14, fontWeight: 600, width: 'fit-content', marginTop: 4,
              }}>
                Subscribe Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING TABLE */}
      <section style={{ padding: '80px 0', background: '#fafaf8' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <h2 style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.025em', marginBottom: 12 }}>
              Full price list
            </h2>
            <p style={{ color: '#5a5a56', fontSize: 16 }}>No surprises. No hidden fees.</p>
          </div>

          <div style={{ border: '1px solid #e8e8e5', borderRadius: 20, overflow: 'hidden' }}>
            {[
              ['Item', 'Service', 'Price', 'Time'],
              ['T-shirts / Casual', 'Wash & Fold', '₹50/kg', '24hr'],
              ['Formal Shirts', 'Wash + Iron', '₹20/pc', '24hr'],
              ['Trousers', 'Wash + Iron', '₹30/pc', '24hr'],
              ['Sarees', 'Dry Clean', '₹200–350', '48hr'],
              ['Suits (2-piece)', 'Dry Clean', '₹400–600', '48hr'],
              ['Woollen Sweater', 'Dry Clean', '₹150–250', '48hr'],
              ['Bed Sheets', 'Wash & Fold', '₹80/pc', '24hr'],
              ['Curtains', 'Wash & Fold', '₹120/pc', '48hr'],
              ['Iron Only — Shirt', 'Iron', '₹15/pc', 'Same day'],
              ['Iron Only — Trouser', 'Iron', '₹20/pc', 'Same day'],
            ].map((row, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr',
                padding: '14px 24px',
                background: i === 0 ? '#0a0a0a' : i % 2 === 0 ? '#fafaf8' : '#fff',
                borderBottom: i === 0 ? 'none' : '1px solid #f0f0ec',
              }}>
                {row.map((cell, j) => (
                  <span key={j} style={{
                    fontSize: i === 0 ? 12 : 15,
                    fontWeight: i === 0 ? 600 : j === 0 ? 400 : 400,
                    color: i === 0 ? '#888' : j === 2 ? '#0a0a0a' : j === 3 ? '#1a8a5a' : '#3a3a36',
                    letterSpacing: i === 0 ? '0.08em' : 0,
                    textTransform: i === 0 ? 'uppercase' : 'none',
                  }}>{cell}</span>
                ))}
              </div>
            ))}
          </div>
          <p style={{ fontSize: 13, color: '#9a9a95', marginTop: 16, textAlign: 'center' }}>
            Prices may vary based on garment condition and weight. Final price confirmed on pickup.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: '#0a0a0a', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(32px, 5vw, 56px)', color: '#fafaf8',
            letterSpacing: '-0.025em', marginBottom: 20,
          }}>
            First wash is <em style={{ color: '#e8a020' }}>free.</em>
          </h2>
          <p style={{ color: '#888', fontSize: 17, marginBottom: 40, fontWeight: 300 }}>No catch. Just try it.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" style={{
              background: '#fafaf8', color: '#0a0a0a',
              padding: '16px 32px', borderRadius: 100, fontSize: 15, fontWeight: 500,
            }}>Book Free First Wash</Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{
              background: '#25d366', color: '#fff',
              padding: '16px 32px', borderRadius: 100, fontSize: 15, fontWeight: 500,
            }}>WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  )
}
