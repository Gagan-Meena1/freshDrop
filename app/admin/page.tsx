'use client'
import { useState, useEffect, useCallback } from 'react'

const ADMIN_PASS = process.env.NEXT_PUBLIC_ADMIN_PASS || 'freshdrop2025'

const STATUS_COLORS: Record<string, { bg: string; color: string; label: string }> = {
  pending:    { bg: '#fdf3e0', color: '#b87a10', label: 'Pending' },
  confirmed:  { bg: '#e6f5ee', color: '#1a8a5a', label: 'Confirmed' },
  picked_up:  { bg: '#e6f0fb', color: '#1855a5', label: 'Picked Up' },
  cleaning:   { bg: '#f0ecfe', color: '#5340c0', label: 'Cleaning' },
  delivered:  { bg: '#f5f5f0', color: '#3a3a36', label: 'Delivered' },
  cancelled:  { bg: '#fef2f2', color: '#dc2626', label: 'Cancelled' },
}

interface Booking {
  _id: string
  name: string
  phone: string
  address: string
  service: string
  weight: string
  slot: string
  note: string
  status: string
  createdAt: string
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pass, setPass] = useState('')
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/booking')
      const data = await res.json()
      setBookings(data.bookings || [])
    } catch {
      console.error('Failed to fetch')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (authed) fetchBookings()
  }, [authed, fetchBookings])

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/booking', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    })
    setBookings(b => b.map(bk => bk._id === id ? { ...bk, status } : bk))
  }

  if (!authed) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: '#0a0a0a', padding: 24,
      }}>
        <div style={{
          background: '#111', border: '1px solid #222',
          borderRadius: 20, padding: '44px 40px', width: '100%', maxWidth: 380,
          textAlign: 'center',
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            background: '#1a1a1a', margin: '0 auto 24px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#e8a020', fontSize: 22, fontFamily: 'serif', fontWeight: 700 }}>F</span>
          </div>
          <h1 style={{
            fontFamily: "'Instrument Serif', serif", fontWeight: 400,
            fontSize: 28, color: '#fafaf8', marginBottom: 8,
          }}>FreshDrop Admin</h1>
          <p style={{ fontSize: 14, color: '#888', marginBottom: 32 }}>Enter admin password to continue</p>
          <input
            type="password" value={pass}
            onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (pass === ADMIN_PASS ? setAuthed(true) : alert('Wrong password'))}
            placeholder="Password"
            style={{
              width: '100%', padding: '14px 16px',
              background: '#1a1a1a', border: '1.5px solid #333',
              borderRadius: 12, color: '#fafaf8', fontSize: 16,
              outline: 'none', marginBottom: 16,
              fontFamily: "'DM Sans', sans-serif",
            }}
          />
          <button
            onClick={() => pass === ADMIN_PASS ? setAuthed(true) : alert('Wrong password')}
            style={{
              width: '100%', padding: '14px',
              background: '#e8a020', color: '#0a0a0a',
              borderRadius: 100, fontSize: 15, fontWeight: 600,
              cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Sign In
          </button>
        </div>
      </div>
    )
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)
  const counts = Object.keys(STATUS_COLORS).reduce((acc, s) => {
    acc[s] = bookings.filter(b => b.status === s).length
    return acc
  }, {} as Record<string, number>)

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0a', paddingTop: 24, paddingBottom: 60 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 36, paddingTop: 12 }}>
          <div>
            <h1 style={{
              fontFamily: "'Instrument Serif', serif", fontWeight: 400,
              fontSize: 32, color: '#fafaf8', marginBottom: 4,
            }}>FreshDrop Dashboard</h1>
            <p style={{ fontSize: 14, color: '#888' }}>{bookings.length} total bookings</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              onClick={fetchBookings}
              style={{
                padding: '10px 20px', borderRadius: 100,
                background: '#1a1a1a', border: '1px solid #333',
                color: '#fafaf8', fontSize: 14, cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              ↻ Refresh
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 12, marginBottom: 32,
        }}>
          <div style={{
            background: '#111', border: '1px solid #222',
            borderRadius: 16, padding: '20px 20px',
          }}>
            <p style={{ fontSize: 28, fontWeight: 600, color: '#fafaf8', marginBottom: 4 }}>{bookings.length}</p>
            <p style={{ fontSize: 13, color: '#888' }}>Total Bookings</p>
          </div>
          {Object.entries(STATUS_COLORS).slice(0, 5).map(([key, val]) => (
            <div key={key} style={{
              background: '#111', border: '1px solid #222',
              borderRadius: 16, padding: '20px 20px',
            }}>
              <p style={{ fontSize: 28, fontWeight: 600, color: val.color, marginBottom: 4 }}>{counts[key] || 0}</p>
              <p style={{ fontSize: 13, color: '#888' }}>{val.label}</p>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {['all', ...Object.keys(STATUS_COLORS)].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: '8px 16px', borderRadius: 100, fontSize: 13,
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                background: filter === f ? '#fafaf8' : '#1a1a1a',
                color: filter === f ? '#0a0a0a' : '#888',
                border: filter === f ? 'none' : '1px solid #222',
                fontWeight: filter === f ? 500 : 400,
                transition: 'all 0.15s',
              }}
            >
              {f === 'all' ? 'All' : STATUS_COLORS[f]?.label} {f === 'all' ? `(${bookings.length})` : `(${counts[f] || 0})`}
            </button>
          ))}
        </div>

        {/* Table */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60, color: '#888' }}>Loading bookings...</div>
        ) : filtered.length === 0 ? (
          <div style={{
            background: '#111', border: '1px solid #222', borderRadius: 20,
            padding: 60, textAlign: 'center', color: '#888',
          }}>
            No bookings found.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(b => {
              const s = STATUS_COLORS[b.status] || STATUS_COLORS.pending
              const date = new Date(b.createdAt)
              return (
                <div key={b._id} style={{
                  background: '#111', border: '1px solid #222',
                  borderRadius: 16, padding: '24px 28px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr auto',
                  gap: 24, alignItems: 'start',
                }}>
                  {/* Customer */}
                  <div>
                    <p style={{ fontWeight: 500, color: '#fafaf8', marginBottom: 4, fontSize: 15 }}>{b.name}</p>
                    <p style={{ fontSize: 13, color: '#888', marginBottom: 4 }}>
                      <a href={`tel:${b.phone}`} style={{ color: '#25d366' }}>{b.phone}</a>
                    </p>
                    <p style={{ fontSize: 12, color: '#666', lineHeight: 1.5 }}>{b.address}</p>
                  </div>

                  {/* Order */}
                  <div>
                    <p style={{ fontSize: 13, color: '#888', marginBottom: 4 }}>Service</p>
                    <p style={{ color: '#fafaf8', fontSize: 14, marginBottom: 6, fontWeight: 500 }}>
                      {b.service.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                    </p>
                    <p style={{ fontSize: 13, color: '#888' }}>{b.weight || 'Weight not specified'}</p>
                    <p style={{ fontSize: 13, color: '#888', marginTop: 4 }}>{b.slot}</p>
                    {b.note && <p style={{ fontSize: 12, color: '#666', marginTop: 6, fontStyle: 'italic' }}>Note: {b.note}</p>}
                  </div>

                  {/* Time */}
                  <div>
                    <p style={{ fontSize: 13, color: '#888', marginBottom: 4 }}>Booked</p>
                    <p style={{ color: '#fafaf8', fontSize: 14 }}>{date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    <p style={{ color: '#888', fontSize: 13 }}>{date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>

                  {/* Status */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 140 }}>
                    <span style={{
                      display: 'inline-block', fontSize: 12, fontWeight: 500,
                      background: s.bg, color: s.color,
                      padding: '4px 12px', borderRadius: 100,
                      textAlign: 'center',
                    }}>{s.label}</span>
                    <select
                      value={b.status}
                      onChange={e => updateStatus(b._id, e.target.value)}
                      style={{
                        padding: '8px 12px', borderRadius: 8, fontSize: 13,
                        background: '#1a1a1a', border: '1px solid #333',
                        color: '#fafaf8', cursor: 'pointer',
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {Object.entries(STATUS_COLORS).map(([key, val]) => (
                        <option key={key} value={key}>{val.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
