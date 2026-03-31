'use client'
import { useState } from 'react'
import Link from 'next/link'

const SERVICES = [
  { value: 'wash-fold', label: 'Wash & Fold', price: 'From ₹50/kg' },
  { value: 'dry-clean', label: 'Dry Clean', price: 'From ₹150/piece' },
  { value: 'iron-only', label: 'Iron Only', price: 'From ₹15/piece' },
  { value: 'express', label: 'Express 24hr', price: '+₹30 premium' },
  { value: 'subscription', label: 'Monthly Subscription', price: '₹499/mo — 10kg/week' },
]

const SLOTS = [
  'Morning — 7am to 10am',
  'Afternoon — 12pm to 3pm',
  'Evening — 5pm to 8pm',
  'Night — 9pm to 11pm',
]

export default function BookPage() {
  const [form, setForm] = useState({
    name: '', phone: '', address: '', service: '', weight: '', slot: '', note: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault()
    const { name, phone, address, service, slot } = form
    if (!name || !phone || !address || !service || !slot) {
      setError('Please fill in all required fields.')
      return
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit Indian mobile number.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setSuccess(true)
      } else {
        setError(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Network error. Please try WhatsApp instead.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'linear-gradient(180deg, #f5f5f0 0%, #fafaf8 100%)',
        paddingTop: 80, padding: '100px 24px',
      }}>
        <div style={{ textAlign: 'center', maxWidth: 480 }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: '#e6f5ee', margin: '0 auto 28px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1a8a5a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20,6 9,17 4,12"/>
            </svg>
          </div>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 42, letterSpacing: '-0.02em', marginBottom: 16, color: '#0a0a0a',
          }}>Booking Confirmed!</h1>
          <p style={{ fontSize: 17, color: '#5a5a56', lineHeight: 1.7, marginBottom: 36 }}>
            We'll reach out on WhatsApp to confirm your pickup time. See you soon, <strong style={{ color: '#0a0a0a' }}>{form.name.split(' ')[0]}</strong>!
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" style={{
              background: '#0a0a0a', color: '#fafaf8',
              padding: '14px 28px', borderRadius: 100, fontSize: 15, fontWeight: 500,
            }}>
              Back to Home
            </Link>
            <a
              href="https://wa.me/919166156249?text=Hi%20FreshDrop!%20Just%20booked%20a%20pickup."
              target="_blank" rel="noopener noreferrer"
              style={{
                background: '#25d366', color: '#fff',
                padding: '14px 28px', borderRadius: 100, fontSize: 15, fontWeight: 500,
              }}
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    )
  }

  const inputStyle = {
    width: '100%', padding: '14px 16px',
    border: '1.5px solid #e8e8e5', borderRadius: 12,
    fontSize: 16, background: '#fff', color: '#0a0a0a',
    outline: 'none', transition: 'border-color 0.2s',
    fontFamily: "'DM Sans', sans-serif",
  }

  const labelStyle = {
    display: 'block', fontSize: 13, fontWeight: 500,
    color: '#5a5a56', marginBottom: 8, letterSpacing: '0.01em',
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #f5f5f0 0%, #fafaf8 100%)',
      paddingTop: 100, paddingBottom: 80,
    }}>
      <div className="container" style={{ maxWidth: 600 }}>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <p style={{ fontSize: 13, fontWeight: 500, color: '#e8a020', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 12 }}>
            Free first wash
          </p>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 'clamp(36px, 6vw, 56px)', letterSpacing: '-0.025em',
            color: '#0a0a0a', marginBottom: 14,
          }}>
            Book your pickup
          </h1>
          <p style={{ fontSize: 16, color: '#5a5a56' }}>
            60 seconds. No account needed. We'll confirm on WhatsApp.
          </p>
        </div>

        <div style={{
          background: '#fff', borderRadius: 24,
          border: '1px solid #e8e8e5', padding: '44px 40px',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

            {/* Name + Phone */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Full Name *</label>
                <input
                  name="name" value={form.name} onChange={handleChange}
                  placeholder="Rajesh Kumar" style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = '#e8a020')}
                  onBlur={e => (e.target.style.borderColor = '#e8e8e5')}
                />
              </div>
              <div>
                <label style={labelStyle}>Mobile Number *</label>
                <input
                  name="phone" value={form.phone} onChange={handleChange}
                  placeholder="98XXXXXXXX" maxLength={10} style={inputStyle}
                  onFocus={e => (e.target.style.borderColor = '#e8a020')}
                  onBlur={e => (e.target.style.borderColor = '#e8e8e5')}
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label style={labelStyle}>Pickup Address *</label>
              <textarea
                name="address" value={form.address} onChange={handleChange}
                placeholder="House no., Area, Landmark — e.g., 42 Sector 4, Fatehnagar, near SBI ATM"
                rows={3}
                style={{ ...inputStyle, resize: 'none', lineHeight: 1.6 }}
                onFocus={e => (e.target.style.borderColor = '#e8a020')}
                onBlur={e => (e.target.style.borderColor = '#e8e8e5')}
              />
            </div>

            {/* Service */}
            <div>
              <label style={labelStyle}>Service Required *</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {SERVICES.map(s => (
                  <button
                    key={s.value}
                    onClick={() => { setForm(f => ({ ...f, service: s.value })); setError('') }}
                    style={{
                      padding: '12px 16px', borderRadius: 12, textAlign: 'left',
                      border: form.service === s.value ? '2px solid #0a0a0a' : '1.5px solid #e8e8e5',
                      background: form.service === s.value ? '#0a0a0a' : '#fff',
                      cursor: 'pointer', transition: 'all 0.15s',
                    }}
                  >
                    <p style={{ fontSize: 14, fontWeight: 500, color: form.service === s.value ? '#fafaf8' : '#0a0a0a', marginBottom: 2 }}>{s.label}</p>
                    <p style={{ fontSize: 12, color: form.service === s.value ? '#aaa' : '#9a9a95' }}>{s.price}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Weight estimate + slot */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label style={labelStyle}>Estimated Weight</label>
                <select
                  name="weight" value={form.weight} onChange={handleChange}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => (e.target.style.borderColor = '#e8a020')}
                  onBlur={e => (e.target.style.borderColor = '#e8e8e5')}
                >
                  <option value="">Not sure</option>
                  <option value="1-3kg">1–3 kg (light load)</option>
                  <option value="3-6kg">3–6 kg (medium)</option>
                  <option value="6-10kg">6–10 kg (heavy)</option>
                  <option value="10kg+">10+ kg (bulk)</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Preferred Pickup Slot *</label>
                <select
                  name="slot" value={form.slot} onChange={handleChange}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => (e.target.style.borderColor = '#e8a020')}
                  onBlur={e => (e.target.style.borderColor = '#e8e8e5')}
                >
                  <option value="">Select time slot</option>
                  {SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Note */}
            <div>
              <label style={labelStyle}>Special Instructions (optional)</label>
              <input
                name="note" value={form.note} onChange={handleChange}
                placeholder="e.g. Delicate fabrics, specific stains, doorbell doesn't work..."
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = '#e8a020')}
                onBlur={e => (e.target.style.borderColor = '#e8e8e5')}
              />
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background: '#fef2f2', border: '1px solid #fecaca',
                borderRadius: 10, padding: '12px 16px',
              }}>
                <p style={{ fontSize: 14, color: '#dc2626' }}>{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: '100%', padding: '17px',
                background: loading ? '#5a5a56' : '#0a0a0a',
                color: '#fafaf8', borderRadius: 100,
                fontSize: 16, fontWeight: 500,
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {loading ? 'Booking...' : 'Confirm Pickup Booking →'}
            </button>

            <p style={{ textAlign: 'center', fontSize: 13, color: '#9a9a95' }}>
              Prefer WhatsApp?{' '}
              <a href="https://wa.me/919166156249?text=Hi%20FreshDrop!%20I%20want%20to%20book%20a%20pickup."
                target="_blank" rel="noopener noreferrer"
                style={{ color: '#25d366', fontWeight: 500 }}>
                Message us directly →
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
