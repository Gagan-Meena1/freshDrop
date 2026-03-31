'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? 'rgba(250,250,248,0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 24px',
    }}>
      <div style={{
        maxWidth: 1120, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64,
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: '#0a0a0a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ color: '#e8a020', fontSize: 16, fontWeight: 700, fontFamily: 'serif' }}>F</span>
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 17, letterSpacing: '-0.02em' }}>
            FreshDrop
          </span>
        </Link>

        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="desktop-nav">
          {[
            ['Services', '/services'],
            ['How It Works', '/how-it-works'],
            ['For Businesses', '/for-businesses'],
            ['About', '/about'],
          ].map(([label, href]) => (
            <Link key={href} href={href} style={{
              fontSize: 14, fontWeight: 400, color: '#5a5a56',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#0a0a0a')}
            onMouseLeave={e => (e.currentTarget.style.color = '#5a5a56')}
            >
              {label}
            </Link>
          ))}
        </div>

        <Link href="/book" style={{
          background: '#0a0a0a', color: '#fafaf8',
          padding: '9px 20px', borderRadius: 100,
          fontSize: 14, fontWeight: 500,
          transition: 'background 0.2s',
        }}>
          Book Pickup
        </Link>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  )
}
