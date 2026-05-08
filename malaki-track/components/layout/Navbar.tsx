'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Zap } from 'lucide-react'

const navLinks = [
  { label: 'Fonctionnalités', href: '#features' },
  { label: 'Comment ça marche', href: '#how' },
  { label: 'Témoignages', href: '#testimonials' },
  { label: 'Tarifs', href: '#pricing' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        height: 66,
        background: scrolled ? 'rgba(12,10,7,0.92)' : 'rgba(12,10,7,0.5)',
        backdropFilter: 'blur(20px)',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
        transition: 'all 0.3s ease',
        display: 'flex', alignItems: 'center',
        padding: '0 5%',
        justifyContent: 'space-between',
        boxShadow: scrolled ? '0 4px 40px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
        <div style={{
          width: 34, height: 34,
          background: 'linear-gradient(135deg, #f79d32, #f97316)',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(247,157,50,0.3)',
        }}>
          <Zap size={18} color="#0c0a07" fill="#0c0a07" />
        </div>
        <span style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: '1.15rem', color: '#f5f0e8', letterSpacing: '-0.01em',
        }}>
          Malaki<span style={{ color: '#f79d32' }}>Track</span>
        </span>
      </Link>

      {/* Desktop nav */}
      <ul style={{ display: 'flex', gap: 36, listStyle: 'none', alignItems: 'center' }}
        className="hidden md:flex">
        {navLinks.map(l => (
          <li key={l.label}>
            <a href={l.href} style={{
              color: 'var(--muted)', textDecoration: 'none',
              fontSize: '0.875rem', fontWeight: 400,
              transition: 'color 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
            >{l.label}</a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Link href="/auth/login" style={{
          color: 'var(--muted)', textDecoration: 'none',
          fontSize: '0.875rem', padding: '8px 14px',
          borderRadius: 8, transition: 'all 0.2s',
          fontFamily: 'DM Sans, sans-serif',
        }}
          className="hidden sm:block"
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text)'; (e.currentTarget as HTMLElement).style.background = 'var(--card)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--muted)'; (e.currentTarget as HTMLElement).style.background = 'none' }}
        >Connexion</Link>
        <Link href="/auth/signup" className="btn-amber" style={{ padding: '9px 20px', fontSize: '0.82rem', borderRadius: 9 }}>
          Essai gratuit →
        </Link>
        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text)', padding: 6, display: 'none',
          }}
          className="block md:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          position: 'fixed', top: 66, left: 0, right: 0,
          background: 'rgba(12,10,7,0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          padding: '20px 5% 28px',
          display: 'flex', flexDirection: 'column', gap: 4,
          animation: 'fadeIn 0.2s ease',
        }}>
          {navLinks.map(l => (
            <a key={l.label} href={l.href}
              onClick={() => setMobileOpen(false)}
              style={{
                color: 'var(--muted)', textDecoration: 'none',
                fontSize: '1rem', padding: '12px 0',
                borderBottom: '1px solid var(--border)',
                display: 'block',
              }}
            >{l.label}</a>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
            <Link href="/auth/login" className="btn-outline-light" style={{ padding: '12px 20px', justifyContent: 'center', fontSize: '0.9rem' }}>Connexion</Link>
            <Link href="/auth/signup" className="btn-amber" style={{ padding: '12px 20px', fontSize: '0.9rem' }}>Essai gratuit →</Link>
          </div>
        </div>
      )}
    </nav>
  )
}
