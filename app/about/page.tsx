import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section style={{
        paddingTop: 140, paddingBottom: 80,
        background: 'linear-gradient(180deg, #f5f5f0 0%, #fafaf8 100%)',
      }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>Our Story</p>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(40px, 6vw, 72px)', letterSpacing: '-0.025em',
            color: '#0a0a0a', marginBottom: 32, lineHeight: 1.05,
          }}>
            Built out of a real<br />
            <em style={{ fontStyle: 'italic', color: '#e8a020' }}>frustration</em>
          </h1>
          <p style={{ fontSize: 20, color: '#3a3a36', lineHeight: 1.8, fontWeight: 300, marginBottom: 20 }}>
            I'm an IIT Kharagpur student from Udaipur. And like most students, I had better things to do with my Sundays than deal with laundry.
          </p>
          <p style={{ fontSize: 18, color: '#5a5a56', lineHeight: 1.8, fontWeight: 300, marginBottom: 20 }}>
            The problem wasn't just time. It was trust. Udaipur has dry cleaners and laundries — but nobody could tell me if my clothes were being washed separately, or if they'd be back on time, or even what would happen if something got damaged. It was all based on faith.
          </p>
          <p style={{ fontSize: 18, color: '#5a5a56', lineHeight: 1.8, fontWeight: 300 }}>
            So I built what I wished existed. A laundry service that treats your clothes the way you would — carefully, separately, and with accountability built in from the start.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section style={{ padding: '80px 0', background: '#0a0a0a' }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(32px, 5vw, 56px)', color: '#fafaf8',
            letterSpacing: '-0.025em', lineHeight: 1.1, marginBottom: 28,
          }}>
            The one promise we<br />
            <em style={{ fontStyle: 'italic', color: '#e8a020' }}>never break</em>
          </h2>
          <p style={{ fontSize: 18, color: '#888', lineHeight: 1.8, fontWeight: 300 }}>
            Your clothes are never mixed with anyone else's. That's it. One promise. Every system we've built, every process we've designed, every hire we make — it's all in service of keeping that promise.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section style={{ padding: '100px 0', background: '#fafaf8' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <h2 style={{
              fontFamily: "'Instrument Serif', serif", fontWeight: 400,
              fontSize: 'clamp(32px, 5vw, 52px)', letterSpacing: '-0.025em',
            }}>
              What we stand for
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              {
                title: 'Accountability over promises',
                body: 'Anyone can promise careful handling. We photograph your clothes before and after, so you don\'t have to take our word for it. Evidence is better than trust.',
                accent: '#e8a020',
              },
              {
                title: 'Simplicity as a feature',
                body: 'No app. No account. No passwords. One WhatsApp message and it\'s done. We believe simplicity is a form of respect for your time.',
                accent: '#1a8a5a',
              },
              {
                title: 'Guarantees that cost us',
                body: '24-hour delivery or it\'s free. This isn\'t marketing. We\'ve written it into our process because a guarantee that never gets triggered means we\'re doing our job.',
                accent: '#5340c0',
              },
              {
                title: 'Local, but world-class',
                body: 'We\'re a Udaipur business. But the standard we hold ourselves to is the same as the best laundry services anywhere in the world. Being local is our identity. Being excellent is our standard.',
                accent: '#0a0a0a',
              },
            ].map(v => (
              <div key={v.title} style={{
                background: '#fff', border: '1px solid #e8e8e5',
                borderRadius: 20, padding: '36px 32px',
              }}>
                <div style={{ width: 36, height: 3, background: v.accent, borderRadius: 2, marginBottom: 24 }}></div>
                <h3 style={{
                  fontFamily: "'Instrument Serif', serif", fontWeight: 400,
                  fontSize: 22, color: '#0a0a0a', marginBottom: 14, lineHeight: 1.3,
                }}>{v.title}</h3>
                <p style={{ fontSize: 15, color: '#5a5a56', lineHeight: 1.75 }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section style={{ padding: '80px 0', background: '#f5f5f0' }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div style={{
            background: '#fff', border: '1px solid #e8e8e5',
            borderRadius: 24, padding: '52px 48px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 32 }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: '#0a0a0a', color: '#e8a020',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, fontWeight: 700, fontFamily: 'serif', flexShrink: 0,
              }}>FD</div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 17, color: '#0a0a0a', marginBottom: 3 }}>FreshDrop Founder</p>
                <p style={{ fontSize: 14, color: '#9a9a95' }}>IIT Kharagpur · Udaipur, Rajasthan</p>
              </div>
            </div>

            <blockquote style={{
              fontFamily: "'Instrument Serif', serif", fontStyle: 'italic',
              fontSize: 'clamp(20px, 3vw, 26px)', color: '#0a0a0a',
              lineHeight: 1.55, letterSpacing: '-0.01em',
              borderLeft: '3px solid #e8a020', paddingLeft: 24, marginBottom: 28,
            }}>
              "I'm building FreshDrop because Udaipur deserves a laundry service that actually works — and because I believe a student from an IIT can build something world-class for their own city."
            </blockquote>

            <p style={{ fontSize: 15, color: '#5a5a56', lineHeight: 1.75 }}>
              FreshDrop is part of the aggregator-first model — we connect Udaipur's best dry cleaners with customers who demand reliability, transparency, and speed. We don't own machinery. We own the process.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ padding: '80px 0', background: '#fafaf8' }}>
        <div className="container" style={{ maxWidth: 640 }}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <h2 style={{
              fontFamily: "'Instrument Serif', serif", fontWeight: 400,
              fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.025em',
            }}>
              Where we're headed
            </h2>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', left: 20, top: 8, bottom: 0,
              width: 1, background: '#e8e8e5',
            }}></div>
            {[
              { date: 'Now', label: 'Launch in Fatehnagar & central Udaipur', done: true },
              { date: 'Month 2', label: 'First hotel partnership signed, MOU executed', done: false },
              { date: 'Month 3', label: 'Expand to full Udaipur city coverage', done: false },
              { date: 'Month 6', label: '500+ active customers, ₹1L+ monthly revenue', done: false },
              { date: 'Year 1', label: 'Expand to Jaipur and Jodhpur', done: false },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 28, marginBottom: 32, position: 'relative' }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                  background: m.done ? '#0a0a0a' : '#fff',
                  border: m.done ? 'none' : '1.5px solid #e8e8e5',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: 1,
                }}>
                  {m.done
                    ? <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7l3 3 5-5" stroke="#e8a020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    : <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#e8e8e5' }}></div>
                  }
                </div>
                <div style={{ paddingTop: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#e8a020', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: 4 }}>{m.date}</span>
                  <p style={{ fontSize: 16, color: m.done ? '#0a0a0a' : '#5a5a56', fontWeight: m.done ? 500 : 400 }}>{m.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 0', background: '#0a0a0a', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(32px, 5vw, 56px)', color: '#fafaf8', letterSpacing: '-0.025em', marginBottom: 16,
          }}>
            Be part of the story.
          </h2>
          <p style={{ color: '#888', fontSize: 16, marginBottom: 40 }}>
            First wash is free. Come try it.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/book" style={{
              background: '#fafaf8', color: '#0a0a0a',
              padding: '16px 32px', borderRadius: 100, fontSize: 15, fontWeight: 500,
            }}>Book Pickup</Link>
            <a href="https://wa.me/91XXXXXXXXXX?text=Hi%20FreshDrop!" target="_blank" rel="noopener noreferrer" style={{
              background: '#25d366', color: '#fff',
              padding: '16px 32px', borderRadius: 100, fontSize: 15, fontWeight: 500,
            }}>WhatsApp Us</a>
          </div>
        </div>
      </section>
    </>
  )
}
