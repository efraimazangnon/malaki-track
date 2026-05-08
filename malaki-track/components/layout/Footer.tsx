import Link from 'next/link'
import { Zap } from 'lucide-react'

const footerLinks = {
  Produit: [
    { label: 'Fonctionnalités', href: '#features' },
    { label: 'Tarifs', href: '#pricing' },
    { label: 'API Docs', href: '#' },
    { label: 'Changelog', href: '#' },
  ],
  Ressources: [
    { label: 'Blog', href: '#' },
    { label: 'Guide de démarrage', href: '/auth/signup' },
    { label: 'Contact', href: '#contact' },
    { label: 'Tutoriels', href: '#' },
  ],
  Légal: [
    { label: 'Confidentialité', href: '#' },
    { label: "Conditions d'utilisation", href: '#' },
    { label: 'Cookies', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
      padding: '64px 5% 36px',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr 1fr',
        gap: 48, marginBottom: 52,
      }} className="footer-grid">
        {/* Brand */}
        <div>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 14 }}>
            <div style={{
              width: 32, height: 32,
              background: 'linear-gradient(135deg, #f79d32, #f97316)',
              borderRadius: 9,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={16} color="#0c0a07" fill="#0c0a07" />
            </div>
            <span style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: '1.05rem', color: '#f5f0e8',
            }}>
              Malaki<span style={{ color: '#f79d32' }}>Track</span>
            </span>
          </Link>
          <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7, maxWidth: 260 }}>
            La plateforme analytics pour les e-commerçants d'Afrique de l'Ouest. Vois ton profit réel, prends les bonnes décisions.
          </p>
          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            {['in', 'fb', 'ig'].map(s => (
              <a key={s} href="#" style={{
                width: 32, height: 32,
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 8, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '0.72rem', fontWeight: 700,
                color: 'var(--muted)', textDecoration: 'none', textTransform: 'uppercase',
                transition: 'all 0.2s',
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--amber)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--amber)'
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                  ;(e.currentTarget as HTMLElement).style.color = 'var(--muted)'
                }}
              >{s}</a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(footerLinks).map(([group, links]) => (
          <div key={group}>
            <h4 style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '0.72rem', textTransform: 'uppercase',
              letterSpacing: '0.12em', color: 'var(--muted2)',
              marginBottom: 18,
            }}>{group}</h4>
            <ul style={{ listStyle: 'none' }}>
              {links.map(l => (
                <li key={l.label} style={{ marginBottom: 10 }}>
                  <a href={l.href} style={{
                    color: 'var(--muted)', textDecoration: 'none',
                    fontSize: '0.875rem', transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--muted)')}
                  >{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="divider-amber" style={{ marginBottom: 24 }} />

      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 12,
        fontSize: '0.78rem', color: 'var(--muted2)',
      }}>
        <span>© {new Date().getFullYear()} MalakiTrack · Conçu pour l'Afrique de l'Ouest</span>
        <a href="https://wa.me/22900000000" target="_blank" rel="noreferrer" style={{
          display: 'flex', alignItems: 'center', gap: 6,
          color: '#25D366', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 500,
        }}>
          💬 Contacter sur WhatsApp
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}
