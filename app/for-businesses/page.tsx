"use client"
import Link from 'next/link'

const WHATSAPP_BIZ = 'https://wa.me/919166156249?text=' + encodeURIComponent("Hi FreshDrop! I'm interested in a business laundry partnership.")

export default function ForBusinessesPage() {
  return (
    <>
      {/* HERO */}
      <section style={{
        paddingTop: 140, paddingBottom: 80,
        background: '#0a0a0a', textAlign: 'center',
      }}>
        <div className="container">
          <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>For Businesses</p>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(40px, 6vw, 76px)', letterSpacing: '-0.025em',
            color: '#fafaf8', marginBottom: 20, lineHeight: 1.05,
          }}>
            We handle the linen.<br />
            <em style={{ fontStyle: 'italic', color: '#e8a020' }}>You handle the guests.</em>
          </h1>
          <p style={{ fontSize: 18, color: '#888', maxWidth: 520, margin: '0 auto 44px', fontWeight: 300, lineHeight: 1.7 }}>
            Volume pricing, daily pickup, and 24-hour turnaround for hotels, cloth rental shops, and PGs across Udaipur.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={WHATSAPP_BIZ} target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              background: '#25d366', color: '#fff',
              padding: '16px 32px', borderRadius: 100, fontSize: 16, fontWeight: 500,
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Get Business Quote
            </a>
            <Link href="/book" style={{
              display: 'inline-flex', alignItems: 'center',
              background: 'transparent', color: '#fafaf8',
              padding: '15px 31px', borderRadius: 100, fontSize: 16, fontWeight: 500,
              border: '1.5px solid #333',
            }}>
              Book a Trial Pickup
            </Link>
          </div>
        </div>
      </section>

      {/* 3 SEGMENTS */}
      <section style={{ padding: '100px 0', background: '#fafaf8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{
              fontFamily: "'Instrument Serif', serif", fontWeight: 400,
              fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.025em',
            }}>Built for Udaipur's<br /><em style={{ fontStyle: 'italic', color: '#e8a020' }}>most demanding businesses</em></h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {[
              {
                emoji: '🏨',
                title: 'Hotels & Resorts',
                pitch: 'Your guests notice the linen. We make sure it is always perfect.',
                points: [
                  'Daily pickup — morning before 8am',
                  '24-hour return for all room linen',
                  'No minimum — scale up or down anytime',
                  'Dedicated business WhatsApp line',
                  'Monthly invoice, single payment',
                  'Photo documentation for all batches',
                ],
                cta: 'Get Hotel Pricing',
                bg: '#fff', border: '1px solid #e8e8e5',
              },
              {
                emoji: '👗',
                title: 'Cloth Rental Shops',
                pitch: 'Wedding season in Udaipur is non-stop. So are we.',
                points: [
                  'Express 6-hour turnaround available',
                  'Lehenga, sherwani, saree specialists',
                  'Bulk discount — the more you send, the less you pay',
                  'Pre-event urgent slots on request',
                  'Stain treatment included',
                  'Pressed & hung, ready to rack',
                ],
                cta: 'Get Rental Shop Pricing',
                bg: '#0a0a0a', border: 'none',
              },
              {
                emoji: '🏠',
                title: 'PGs & Hostels',
                pitch: 'Keep residents happy. Keep management simple.',
                points: [
                  'Weekly resident pickup plans',
                  '₹499/resident/month — bill direct or bundle',
                  'Common area linen service available',
                  'Zero setup cost — we onboard you',
                  'Residents book on their own WhatsApp',
                  'Monthly usage summary for management',
                ],
                cta: 'Get PG Pricing',
                bg: '#fff', border: '1px solid #e8e8e5',
              },
            ].map(seg => (
              <div key={seg.title} style={{
                background: seg.bg, border: seg.border,
                borderRadius: 24, padding: '44px 36px',
                display: 'flex', flexDirection: 'column', gap: 0,
              }}>
                <span style={{ fontSize: 36, marginBottom: 20, display: 'block' }}>{seg.emoji}</span>
                <h3 style={{
                  fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                  fontSize: 26, color: seg.bg === '#0a0a0a' ? '#fafaf8' : '#0a0a0a', marginBottom: 10,
                }}>{seg.title}</h3>
                <p style={{
                  fontSize: 16, color: seg.bg === '#0a0a0a' ? '#888' : '#5a5a56',
                  lineHeight: 1.65, marginBottom: 28,
                }}>{seg.pitch}</p>
                <div style={{ flex: 1, marginBottom: 32 }}>
                  {seg.points.map(pt => (
                    <div key={pt} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ marginTop: 3, flexShrink: 0 }}>
                        <circle cx="7" cy="7" r="6.5" stroke={seg.bg === '#0a0a0a' ? '#e8a020' : '#1a8a5a'} strokeWidth="1"/>
                        <path d="M4 7l2 2 4-4" stroke={seg.bg === '#0a0a0a' ? '#e8a020' : '#1a8a5a'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <span style={{ fontSize: 14, color: seg.bg === '#0a0a0a' ? '#aaa' : '#3a3a36', lineHeight: 1.5 }}>{pt}</span>
                    </div>
                  ))}
                </div>
                <a href={WHATSAPP_BIZ} target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-block',
                  background: seg.bg === '#0a0a0a' ? '#e8a020' : '#0a0a0a',
                  color: seg.bg === '#0a0a0a' ? '#0a0a0a' : '#fafaf8',
                  padding: '13px 24px', borderRadius: 100,
                  fontSize: 14, fontWeight: 600, textAlign: 'center',
                }}>{seg.cta} →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY FRESHDROP FOR BIZ */}
      <section style={{ padding: '80px 0', background: '#f5f5f0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>Why Businesses Choose Us</p>
              <h2 style={{
                fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.02em', marginBottom: 20,
              }}>
                The laundry partner<br />you actually rely on
              </h2>
              <p style={{ fontSize: 16, color: '#5a5a56', lineHeight: 1.75, marginBottom: 32 }}>
                We're not a drop-and-forget service. We become part of your operations — predictable, documented, and available when you need us. Udaipur's wedding season doesn't slow down. Neither do we.
              </p>
              <a href={WHATSAPP_BIZ} target="_blank" rel="noopener noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: '#25d366', color: '#fff',
                padding: '14px 28px', borderRadius: 100, fontSize: 15, fontWeight: 500,
              }}>
                Start a Free Trial Week →
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { num: '24hr', label: 'Guaranteed turnaround', sub: 'Or it\'s free. No exceptions.' },
                { num: '100%', label: 'Photo documented', sub: 'Every batch. Full accountability.' },
                { num: '₹0', label: 'Setup cost', sub: 'We onboard you at no charge.' },
                { num: '24/7', label: 'Available for pickup', sub: 'Because your business doesn\'t sleep.' },
              ].map(stat => (
                <div key={stat.num} style={{
                  background: '#fff', border: '1px solid #e8e8e5',
                  borderRadius: 16, padding: '20px 24px',
                  display: 'flex', alignItems: 'center', gap: 20,
                }}>
                  <span style={{
                    fontSize: 28, fontWeight: 700, color: '#0a0a0a',
                    minWidth: 72, fontFamily: "'DM Sans', sans-serif",
                  }}>{stat.num}</span>
                  <div>
                    <p style={{ fontWeight: 500, fontSize: 15, color: '#0a0a0a', marginBottom: 3 }}>{stat.label}</p>
                    <p style={{ fontSize: 13, color: '#9a9a95' }}>{stat.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MOU / PARTNERSHIP */}
      <section style={{ padding: '80px 0', background: '#fdf3e0', borderTop: '1px solid #f0d090', borderBottom: '1px solid #f0d090' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 600 }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.025em', marginBottom: 16,
          }}>
            Formal partnership?<br />We sign an MOU.
          </h2>
          <p style={{ fontSize: 16, color: '#5a5a56', lineHeight: 1.75, marginBottom: 36 }}>
            For hotels and larger businesses, we offer a formal Memorandum of Understanding with agreed SLAs, volume pricing tiers, and dedicated account management. This isn't just a handshake — it's a commitment.
          </p>
          <a href={WHATSAPP_BIZ} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: '#0a0a0a', color: '#fafaf8',
            padding: '16px 32px', borderRadius: 100, fontSize: 15, fontWeight: 500,
          }}>
            Discuss Partnership →
          </a>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section style={{ padding: '80px 0', background: '#0a0a0a', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(28px, 4vw, 44px)', color: '#fafaf8', letterSpacing: '-0.025em', marginBottom: 16,
          }}>
            First week is <em style={{ color: '#e8a020' }}>on us.</em>
          </h2>
          <p style={{ color: '#888', fontSize: 16, marginBottom: 36 }}>Try FreshDrop for your business with zero commitment.</p>
          <a href={WHATSAPP_BIZ} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: '#25d366', color: '#fff',
            padding: '16px 32px', borderRadius: 100, fontSize: 16, fontWeight: 500,
          }}>
            WhatsApp Us Now →
          </a>
        </div>
      </section>
    </>
  )
}
