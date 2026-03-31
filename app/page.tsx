"use client"
import Link from 'next/link'

const WHATSAPP_NUMBER = '919166156249'
const WHATSAPP_MESSAGE = encodeURIComponent("Hi FreshDrop! I'd like to book a laundry pickup.")

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section style={{
        minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        background: 'linear-gradient(180deg, #f5f5f0 0%, #fafaf8 60%)',
        paddingTop: 80,
      }}>
        <div className="container" style={{ textAlign: 'center', paddingTop: 60, paddingBottom: 80 }}>
          <div className="fade-up fade-up-1" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: '#fdf3e0', border: '1px solid #f0d090',
            borderRadius: 100, padding: '6px 16px', marginBottom: 32,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#e8a020', display: 'inline-block' }}></span>
            <span style={{ fontSize: 13, fontWeight: 500, color: '#b87a10' }}>Now serving Udaipur · Free first wash</span>
          </div>

          <h1 className="fade-up fade-up-2" style={{
            fontSize: 'clamp(42px, 7vw, 86px)',
            fontFamily: "'Instrument Serif', serif",
            fontWeight: 400, lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: 28, color: '#0a0a0a',
          }}>
            Your clothes,<br />
            <em style={{ fontStyle: 'italic', color: '#e8a020' }}>picked up.</em><br />
            Dropped back. Perfect.
          </h1>

          <p className="fade-up fade-up-3" style={{
            fontSize: 19, color: '#5a5a56', maxWidth: 520,
            margin: '0 auto 44px', fontWeight: 300, lineHeight: 1.7,
          }}>
            Udaipur's first 24/7 doorstep laundry service. Your clothes never mix with someone else's. Photo proof before and after. Always.
          </p>

          <div className="fade-up fade-up-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary" style={{ fontSize: 16, padding: '16px 32px' }}>
              Book Pickup — 60 seconds
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ fontSize: 16, padding: '16px 32px' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us
            </a>
          </div>

          {/* Trust bar */}
          <div style={{
            display: 'flex', gap: 32, justifyContent: 'center',
            marginTop: 64, flexWrap: 'wrap',
          }}>
            {[
              ['🔒', 'Your clothes, never mixed'],
              ['📸', 'Photo proof, every order'],
              ['⏰', '24/7 pickup available'],
              ['✅', '24-hour delivery guarantee'],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 16 }}>{icon}</span>
                <span style={{ fontSize: 14, color: '#5a5a56', fontWeight: 400 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '100px 0', background: '#fafaf8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Simple Process</p>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.025em', color: '#0a0a0a' }}>
              Laundry done right,<br /><em style={{ fontStyle: 'italic' }}>without the hassle</em>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 2, borderRadius: 20, overflow: 'hidden',
            border: '1px solid #e8e8e5',
          }}>
            {[
              { num: '01', title: 'Book in 60 seconds', desc: 'WhatsApp us or fill the form. Tell us pickup time, address, service needed. Done.', bg: '#0a0a0a', color: '#fafaf8', accent: '#e8a020' },
              { num: '02', title: 'We arrive at your door', desc: 'Our team picks up your clothes in a labeled bag. We photograph everything before it leaves.', bg: '#f5f5f0', color: '#0a0a0a', accent: '#0a0a0a' },
              { num: '03', title: 'Cleaned separately, always', desc: 'Your order is never mixed with anyone else\'s. We treat every item with care.', bg: '#fdf3e0', color: '#0a0a0a', accent: '#b87a10' },
              { num: '04', title: 'Back at your door', desc: 'Delivered within 24 hours, neatly packed. Or it\'s free — that\'s our promise.', bg: '#e6f5ee', color: '#0a0a0a', accent: '#1a8a5a' },
            ].map((step) => (
              <div key={step.num} style={{
                background: step.bg, padding: '48px 36px',
                display: 'flex', flexDirection: 'column', gap: 16,
              }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: step.accent, letterSpacing: '0.08em' }}>{step.num}</span>
                <h3 style={{
                  fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                  fontSize: 22, color: step.color, lineHeight: 1.25,
                }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: step.color, opacity: 0.7, lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLAIMS / DIFFERENTIATORS */}
      <section style={{ padding: '100px 0', background: '#0a0a0a' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <h2 style={{
              fontSize: 'clamp(32px, 5vw, 58px)', color: '#fafaf8',
              letterSpacing: '-0.025em', lineHeight: 1.1,
            }}>
              Not just cleaner.<br />
              <em style={{ fontStyle: 'italic', color: '#e8a020' }}>Handled with care.</em>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 1, border: '1px solid #222', borderRadius: 20, overflow: 'hidden' }}>
            {[
              {
                icon: '◎',
                title: 'Your clothes never mix with others',
                desc: "Every order is handled as a separate batch from start to finish. No exceptions. This is our most important promise and we keep it every single day.",
              },
              {
                icon: '◉',
                title: 'Delivered in 24 hours or it\'s free',
                desc: 'We back our speed with a guarantee. If your order isn\'t back in 24 hours, you don\'t pay. Simple as that.',
              },
              {
                icon: '◈',
                title: 'Photo proof before & after',
                desc: 'We photograph your clothes before pickup and after cleaning. You see exactly what was received and what was returned.',
              },
              {
                icon: '◇',
                title: '24/7 pickup, on your schedule',
                desc: 'Early morning. Late night. Weekends. We\'re available because your schedule doesn\'t follow office hours.',
              },
              {
                icon: '◆',
                title: 'Booked in under 60 seconds',
                desc: 'Name, address, slot. That\'s it. No account needed, no app to download. One WhatsApp message and it\'s done.',
              },
              {
                icon: '◐',
                title: 'Trusted by Udaipur\'s finest',
                desc: 'Hotels, cloth rental shops, and thousands of residents trust FreshDrop for reliable, consistent quality every time.',
              },
            ].map((claim) => (
              <div key={claim.title} style={{
                background: '#111', padding: '44px 36px',
                borderRight: '1px solid #222', borderBottom: '1px solid #222',
                transition: 'background 0.2s',
              }}>
                <span style={{ fontSize: 24, color: '#e8a020', display: 'block', marginBottom: 20 }}>{claim.icon}</span>
                <h3 style={{
                  fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                  fontSize: 20, color: '#fafaf8', marginBottom: 12, lineHeight: 1.3,
                }}>{claim.title}</h3>
                <p style={{ fontSize: 14, color: '#888', lineHeight: 1.7 }}>{claim.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section style={{ padding: '100px 0', background: '#fafaf8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>Services</p>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.025em' }}>
              Everything your wardrobe needs
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {[
              { label: 'Wash & Fold', price: 'From ₹50/kg', tag: 'Most popular', tagColor: '#e8a020', desc: 'Machine wash, dried, neatly folded. Returned in 24 hours.' },
              { label: 'Dry Clean', price: 'From ₹150/piece', tag: null, desc: 'Professional care for your delicate and premium garments.' },
              { label: 'Iron Only', price: 'From ₹15/piece', tag: null, desc: 'Crisp, wrinkle-free clothes ready to wear.' },
              { label: 'Express 24hr', price: '+₹30 premium', tag: 'Fastest', tagColor: '#1a8a5a', desc: 'Same rules, faster turnaround. For when you need it urgently.' },
            ].map((s) => (
              <div key={s.label} style={{
                background: '#fff', border: '1px solid #e8e8e5',
                borderRadius: 20, padding: '32px 28px',
                transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(0,0,0,0.08)'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.boxShadow = 'none'
                ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
              }}
              >
                {s.tag && (
                  <span style={{
                    display: 'inline-block', fontSize: 11, fontWeight: 600,
                    color: s.tagColor, background: s.tagColor + '18',
                    padding: '3px 10px', borderRadius: 100, marginBottom: 16,
                    letterSpacing: '0.06em', textTransform: 'uppercase',
                  }}>{s.tag}</span>
                )}
                <h3 style={{
                  fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                  fontSize: 22, marginBottom: 8, color: '#0a0a0a',
                }}>{s.label}</h3>
                <p style={{ fontSize: 17, fontWeight: 600, color: '#0a0a0a', marginBottom: 12 }}>{s.price}</p>
                <p style={{ fontSize: 14, color: '#5a5a56', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 44 }}>
            <Link href="/services" className="btn-outline">View full pricing →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '100px 0', background: '#f5f5f0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.025em' }}>
              Udaipur loves FreshDrop
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {[
              {
                name: 'Priya Sharma', role: 'Working Professional, Udaipur',
                quote: "I used to spend my Sundays on laundry. Now I just WhatsApp FreshDrop. Everything comes back perfectly folded by Monday morning. This is genuinely life-changing.",
                initials: 'PS',
              },
              {
                name: 'Rohan Mehta', role: 'Hotel Manager, City Palace Area',
                quote: "We handle 80+ rooms and FreshDrop picks up our linen daily. Zero delays in 3 months. Their photo documentation gives us peace of mind we didn't have before.",
                initials: 'RM',
              },
              {
                name: 'Ananya Singh', role: 'Student, Udaipur',
                quote: "₹499 a month for weekly pickup? Honestly the best subscription I have. And they actually keep my clothes separate — I've tested it. They really do.",
                initials: 'AS',
              },
            ].map((t) => (
              <div key={t.name} style={{
                background: '#fff', border: '1px solid #e8e8e5',
                borderRadius: 20, padding: '36px 32px',
              }}>
                <div style={{
                  display: 'flex', gap: 4, marginBottom: 20,
                }}>
                  {[1,2,3,4,5].map(i => (
                    <span key={i} style={{ color: '#e8a020', fontSize: 14 }}>★</span>
                  ))}
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.75, color: '#3a3a36', marginBottom: 28, fontStyle: 'italic' }}>
                  "{t.quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: '#0a0a0a', color: '#e8a020',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 600, letterSpacing: '0.05em',
                  }}>{t.initials}</div>
                  <div>
                    <p style={{ fontWeight: 500, fontSize: 14, color: '#0a0a0a' }}>{t.name}</p>
                    <p style={{ fontSize: 12, color: '#9a9a95' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B BANNER */}
      <section style={{
        padding: '80px 0',
        background: '#fdf3e0',
        borderTop: '1px solid #f0d090', borderBottom: '1px solid #f0d090',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 500, color: '#b87a10', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>For Businesses</p>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.025em', color: '#0a0a0a', marginBottom: 12 }}>
              Running a hotel or<br />cloth rental shop?
            </h2>
            <p style={{ fontSize: 16, color: '#5a5a56', maxWidth: 440, lineHeight: 1.7 }}>
              We handle the linen. You handle the guests. Custom volume pricing, daily pickup schedules, and express 24-hour turnaround for Udaipur's wedding season.
            </p>
          </div>
          <Link href="/for-businesses" className="btn-primary" style={{ whiteSpace: 'nowrap', padding: '18px 36px', fontSize: 16 }}>
            Talk to us →
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{
        padding: '120px 0', textAlign: 'center',
        background: 'linear-gradient(180deg, #fafaf8 0%, #f0efe8 100%)',
      }}>
        <div className="container">
          <h2 style={{
            fontSize: 'clamp(36px, 6vw, 72px)',
            letterSpacing: '-0.03em', marginBottom: 20, color: '#0a0a0a',
          }}>
            Your first wash is<br />
            <em style={{ fontStyle: 'italic', color: '#e8a020' }}>on us.</em>
          </h2>
          <p style={{ fontSize: 18, color: '#5a5a56', marginBottom: 44, fontWeight: 300 }}>
            No catch. No commitment. Just try it.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" className="btn-primary" style={{ fontSize: 16, padding: '18px 36px' }}>
              Book Free First Wash
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank" rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ fontSize: 16, padding: '18px 36px' }}
            >
              WhatsApp Us Now
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0a0a0a', padding: '64px 0 40px', color: '#888' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 40, marginBottom: 48 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: '#1a1a1a', border: '1px solid #333',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ color: '#e8a020', fontSize: 16, fontWeight: 700, fontFamily: 'serif' }}>F</span>
                </div>
                <span style={{ color: '#fafaf8', fontWeight: 600, fontSize: 17 }}>FreshDrop</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 240 }}>
                Udaipur's 24/7 doorstep laundry service. Fresh clothes, zero hassle.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
              <div>
                <p style={{ color: '#fafaf8', fontWeight: 500, fontSize: 14, marginBottom: 16 }}>Service</p>
                {['Services', 'How It Works', 'Book Pickup', 'For Businesses'].map(l => (
                  <p key={l} style={{ fontSize: 14, marginBottom: 10 }}>
                    <Link href={`/${l.toLowerCase().replace(/ /g, '-')}`} style={{ color: '#888', transition: 'color 0.2s' }}
                      onMouseEnter={e => (e.currentTarget.style.color = '#fafaf8')}
                      onMouseLeave={e => (e.currentTarget.style.color = '#888')}
                    >{l}</Link>
                  </p>
                ))}
              </div>
              <div>
                <p style={{ color: '#fafaf8', fontWeight: 500, fontSize: 14, marginBottom: 16 }}>Contact</p>
                <p style={{ fontSize: 14, marginBottom: 10 }}>Fatehnagar, Udaipur</p>
                <p style={{ fontSize: 14, marginBottom: 10 }}>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} style={{ color: '#25d366' }}>WhatsApp Us</a>
                </p>
                <p style={{ fontSize: 14 }}>freshdrop.in</p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ fontSize: 13 }}>© 2025 FreshDrop. Built in Udaipur.</p>
            <p style={{ fontSize: 13 }}>Separate batch. Every order. Always.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
