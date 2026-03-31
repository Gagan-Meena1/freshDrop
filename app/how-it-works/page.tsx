'use client'
import Link from 'next/link'
import { useState } from 'react'

const FAQS = [
  { q: 'Are my clothes really kept separate from others?', a: 'Yes — always, without exception. Every order gets its own labeled bag from the moment we pick it up to the moment we deliver it. Your clothes never touch anyone else\'s in our process. This is the promise we\'re built on.' },
  { q: 'What if something gets damaged?', a: 'We photograph all items before cleaning. If anything is damaged during our process, we take full responsibility and compensate you. We\'ve never had this happen — because we\'re careful — but the guarantee stands.' },
  { q: 'Do I need to download an app or create an account?', a: 'No. You can book via WhatsApp or our booking form with just your name, phone, and address. No signup, no app, no passwords. We believe laundry should be simpler, not more complicated.' },
  { q: 'What if I\'m not home for pickup?', a: 'Just leave the bag outside your door and let us know via WhatsApp. We\'ll pick it up and send you a photo confirmation. Many of our customers do this regularly.' },
  { q: 'How do I pay?', a: 'We accept UPI (PhonePe, Google Pay, Paytm), cash, and bank transfer. Payment is due on delivery. No advance needed for first-time customers.' },
  { q: 'What\'s the minimum order?', a: 'No minimum for dry cleaning. For wash & fold, minimum is 2kg. Subscription plans start at 10kg/week.' },
  { q: 'Can I request a specific pickup time?', a: 'Yes. We offer four slots — morning (7–10am), afternoon (12–3pm), evening (5–8pm), and night (9–11pm). Subscription customers get a fixed slot every week.' },
  { q: 'Do you handle stains?', a: 'We do basic stain treatment included in the service. For heavy or set-in stains (grease, ink, blood), we\'ll let you know upfront if the stain is treatable. No hidden "stain removal" charges sprung on you at delivery.' },
]

export default function HowItWorksPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <>
      {/* HERO */}
      <section style={{
        paddingTop: 140, paddingBottom: 80,
        background: 'linear-gradient(180deg, #f5f5f0 0%, #fafaf8 100%)',
        textAlign: 'center',
      }}>
        <div className="container">
          <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>The Process</p>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-0.025em',
            color: '#0a0a0a', marginBottom: 20, lineHeight: 1.05,
          }}>
            Simple.<br />
            <em style={{ fontStyle: 'italic', color: '#e8a020' }}>Transparent.</em><br />
            Reliable.
          </h1>
          <p style={{ fontSize: 18, color: '#5a5a56', maxWidth: 480, margin: '0 auto', fontWeight: 300, lineHeight: 1.7 }}>
            Here's exactly what happens from the moment you book to the moment your clothes are back at your door.
          </p>
        </div>
      </section>

      {/* STEP-BY-STEP */}
      <section style={{ padding: '80px 0', background: '#fafaf8' }}>
        <div className="container" style={{ maxWidth: 800 }}>
          {[
            {
              num: '01',
              title: 'You book — in 60 seconds',
              body: 'Send us a WhatsApp message or fill our booking form. We need just three things: your name, address, and preferred pickup slot. No account, no app, no nonsense.',
              detail: 'We confirm your booking within 15 minutes during operating hours. You\'ll get a WhatsApp message with your booking reference.',
              bg: '#0a0a0a', textColor: '#fafaf8', numColor: '#e8a020',
            },
            {
              num: '02',
              title: 'We arrive at your door',
              body: 'Our team arrives within your chosen slot. We bring a pre-labeled bag with your unique order number printed on it.',
              detail: 'Before anything leaves your hands, we photograph every item. You\'ll receive this photo on WhatsApp immediately. If we notice any pre-existing stains or damage, we\'ll tell you right then.',
              bg: '#fdf3e0', textColor: '#0a0a0a', numColor: '#b87a10',
            },
            {
              num: '03',
              title: 'Your clothes are cleaned — separately',
              body: 'Your order goes through the cleaning process in its own separate batch. Your clothes never share a wash cycle, a dry cleaning drum, or a drying rack with anyone else\'s.',
              detail: 'Each garment is treated according to its fabric type and care label. Delicates are hand-checked before machine processing.',
              bg: '#0a0a0a', textColor: '#fafaf8', numColor: '#e8a020',
            },
            {
              num: '04',
              title: 'Quality checked, packed',
              body: 'Before packing, every item is checked against your intake photos. We verify count, condition, and quality.',
              detail: 'You receive an "on the way" WhatsApp message with the after-cleaning photos. Everything packed neatly — folded items in bags, ironed items on hangers.',
              bg: '#e6f5ee', textColor: '#0a0a0a', numColor: '#1a8a5a',
            },
            {
              num: '05',
              title: 'Back at your door — within 24 hours',
              body: 'Delivery within 24 hours of pickup, guaranteed. If we miss this window, your order is free. No questions asked.',
              detail: 'Pay on delivery via UPI or cash. That\'s it — done. Your clothes are back, fresh, and accounted for.',
              bg: '#fafaf8', textColor: '#0a0a0a', numColor: '#0a0a0a',
            },
          ].map((step, i) => (
            <div key={step.num} style={{
              background: step.bg,
              border: step.bg === '#fafaf8' ? '1px solid #e8e8e5' : 'none',
              borderRadius: 24, padding: '48px 44px',
              marginBottom: 16, position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: 32, right: 40,
                fontSize: 96, fontFamily: "'Instrument Serif', serif",
                color: step.textColor, opacity: 0.04, lineHeight: 1,
                fontStyle: 'italic', userSelect: 'none',
              }}>{step.num}</div>
              <span style={{ fontSize: 13, fontWeight: 600, color: step.numColor, letterSpacing: '0.1em', marginBottom: 16, display: 'block' }}>{step.num}</span>
              <h2 style={{
                fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                fontSize: 'clamp(24px, 3.5vw, 36px)', color: step.textColor,
                marginBottom: 16, letterSpacing: '-0.02em',
              }}>{step.title}</h2>
              <p style={{ fontSize: 17, color: step.textColor, opacity: 0.8, lineHeight: 1.7, marginBottom: 16 }}>{step.body}</p>
              <p style={{ fontSize: 14, color: step.textColor, opacity: 0.55, lineHeight: 1.7 }}>{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GUARANTEE BANNER */}
      <section style={{ padding: '64px 0', background: '#0a0a0a' }}>
        <div className="container">
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 1, background: '#1a1a1a', borderRadius: 20, overflow: 'hidden',
            border: '1px solid #1a1a1a',
          }}>
            {[
              { icon: '◎', label: '24-hr delivery guarantee', sub: 'Or it\'s completely free' },
              { icon: '◉', label: 'Separate batch, every order', sub: 'No exceptions, ever' },
              { icon: '◈', label: 'Photo proof', sub: 'Before & after, every time' },
              { icon: '◇', label: '24/7 pickup', sub: 'On your schedule' },
            ].map(g => (
              <div key={g.label} style={{
                background: '#111', padding: '36px 28px', textAlign: 'center',
              }}>
                <span style={{ fontSize: 28, color: '#e8a020', display: 'block', marginBottom: 14 }}>{g.icon}</span>
                <p style={{ fontWeight: 500, color: '#fafaf8', fontSize: 15, marginBottom: 6 }}>{g.label}</p>
                <p style={{ fontSize: 13, color: '#888' }}>{g.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '100px 0', background: '#fafaf8' }}>
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{
              fontFamily: "'Instrument Serif', serif", fontWeight: 400,
              fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.025em',
            }}>
              Every question,<br /><em style={{ fontStyle: 'italic', color: '#e8a020' }}>answered</em>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {FAQS.map((faq, i) => (
              <div
                key={i}
                style={{
                  background: '#fff', border: '1px solid #e8e8e5',
                  borderRadius: 16, overflow: 'hidden',
                  transition: 'border-color 0.2s',
                }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width: '100%', padding: '22px 28px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    background: 'none', cursor: 'pointer', textAlign: 'left', gap: 16,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <span style={{ fontSize: 16, fontWeight: 500, color: '#0a0a0a', lineHeight: 1.4 }}>{faq.q}</span>
                  <span style={{
                    fontSize: 20, color: '#9a9a95', flexShrink: 0,
                    transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0)',
                    transition: 'transform 0.2s',
                    display: 'block',
                  }}>+</span>
                </button>
                {openFaq === i && (
                  <div style={{ padding: '0 28px 24px' }}>
                    <p style={{ fontSize: 15, color: '#5a5a56', lineHeight: 1.75 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 52 }}>
            <p style={{ fontSize: 16, color: '#5a5a56', marginBottom: 20 }}>Still have a question?</p>
            <a
              href="https://wa.me/919166156249?text=Hi%20FreshDrop!%20I%20have%20a%20question."
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                background: '#25d366', color: '#fff',
                padding: '14px 28px', borderRadius: 100, fontSize: 15, fontWeight: 500,
              }}
            >
              Ask on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section style={{ padding: '80px 0', background: '#f5f5f0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(32px, 5vw, 56px)', letterSpacing: '-0.025em', marginBottom: 20,
          }}>
            Ready to try it?<br /><em style={{ fontStyle: 'italic', color: '#e8a020' }}>First wash is free.</em>
          </h2>
          <Link href="/book" style={{
            display: 'inline-block', background: '#0a0a0a', color: '#fafaf8',
            padding: '18px 40px', borderRadius: 100, fontSize: 16, fontWeight: 500,
          }}>
            Book Your Pickup →
          </Link>
        </div>
      </section>
    </>
  )
}
