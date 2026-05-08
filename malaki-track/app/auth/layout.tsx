import type { Metadata } from 'next'
import Link from 'next/link'
import { Zap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'MalakiTrack · Connexion',
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Top bar */}
      <div style={{
        padding: '18px 5%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border)',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32,
            background: 'linear-gradient(135deg, #f79d32, #f97316)',
            borderRadius: 9,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 16px rgba(247,157,50,0.3)',
          }}>
            <Zap size={16} color="#0c0a07" fill="#0c0a07" />
          </div>
          <span style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: '1.1rem', color: '#f5f0e8',
          }}>
            Malaki<span style={{ color: '#f79d32' }}>Track</span>
          </span>
        </Link>
        <a href="https://wa.me/22900000000" target="_blank" rel="noreferrer" style={{
          display: 'flex', alignItems: 'center', gap: 7,
          color: '#25D366', fontSize: '0.82rem', textDecoration: 'none', fontWeight: 500,
        }}>
          💬 Besoin d'aide ?
        </a>
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 5%',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background glow */}
        <div style={{
          position: 'absolute',
          width: 600, height: 600,
          background: 'radial-gradient(ellipse, rgba(247,157,50,0.06) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />
        {children}
      </div>

      {/* Footer */}
      <div style={{
        padding: '16px 5%',
        borderTop: '1px solid var(--border)',
        textAlign: 'center',
        fontSize: '0.75rem',
        color: 'var(--muted2)',
      }}>
        © {new Date().getFullYear()} MalakiTrack · Conçu pour l'Afrique de l'Ouest ·{' '}
        <a href="#" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Confidentialité</a>
        {' · '}
        <a href="#" style={{ color: 'var(--muted)', textDecoration: 'none' }}>Conditions</a>
      </div>
    </div>
  )
}
