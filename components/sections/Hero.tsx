'use client'
import Link from 'next/link'
import { TrendingUp, TrendingDown, ShoppingBag, Truck, Megaphone } from 'lucide-react'

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center',
      padding: '130px 5% 80px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background glows */}
      <div style={{
        position: 'absolute', width: 700, height: 700,
        background: 'radial-gradient(ellipse, rgba(247,157,50,0.07) 0%, transparent 70%)',
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: 500, height: 400,
        background: 'radial-gradient(ellipse, rgba(249,115,22,0.05) 0%, transparent 70%)',
        top: '10%', right: '-5%', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', width: 400, height: 300,
        background: 'radial-gradient(ellipse, rgba(247,157,50,0.04) 0%, transparent 70%)',
        bottom: '10%', left: '-5%', pointerEvents: 'none',
      }} />

      {/* Badge */}
      <div className="animate-fade-up" style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        background: 'var(--card)', border: '1px solid rgba(247,157,50,0.2)',
        padding: '7px 16px', borderRadius: 100,
        fontSize: '0.78rem', color: 'var(--muted)',
        marginBottom: 28,
      }}>
        <span style={{ width: 7, height: 7, background: '#f79d32', borderRadius: '50%', display: 'inline-block', animation: 'pulse-amber 2s infinite' }} />
        🌍 Conçu pour les e-commerçants d'Afrique de l'Ouest
      </div>

      {/* Headline */}
      <h1 className="animate-fade-up" style={{
        fontFamily: 'Syne, sans-serif', fontWeight: 800,
        fontSize: 'clamp(2.4rem, 6vw, 4.4rem)',
        lineHeight: 1.08, maxWidth: 860,
        margin: '0 auto 22px',
        animationDelay: '0.1s',
        letterSpacing: '-0.02em',
      }}>
        Centralise tes ventes.{' '}
        <span className="text-gradient">Vois ton profit réel.</span>
        <br />Prends les bonnes décisions.
      </h1>

      <p className="animate-fade-up" style={{
        fontSize: 'clamp(0.95rem, 2vw, 1.12rem)',
        color: 'var(--muted)', maxWidth: 560,
        margin: '0 auto 38px', lineHeight: 1.75,
        fontWeight: 300, animationDelay: '0.2s',
      }}>
        Connecte ta boutique Shopify, WooCommerce ou YouCan. Tes commandes, livreurs et campagnes pub centralisés — ton profit calculé automatiquement, au centime près.
      </p>

      {/* CTAs */}
      <div className="animate-fade-up" style={{
        display: 'flex', gap: 12, justifyContent: 'center',
        flexWrap: 'wrap', marginBottom: 50, animationDelay: '0.3s',
      }}>
        <Link href="/auth/signup" className="btn-amber" style={{ padding: '14px 28px', fontSize: '0.92rem', borderRadius: 11, letterSpacing: '0.01em' }}>
          Commencer gratuitement →
        </Link>
        <a href="#how" className="btn-outline-light" style={{ padding: '14px 24px', fontSize: '0.88rem', borderRadius: 11 }}>
          ▶ Voir comment ça marche
        </a>
      </div>

      {/* Compat */}
      <div className="animate-fade-up" style={{
        display: 'flex', alignItems: 'center', gap: 8,
        justifyContent: 'center', color: 'var(--muted2)',
        fontSize: '0.8rem', marginBottom: 60, flexWrap: 'wrap',
        animationDelay: '0.4s',
      }}>
        <span>Compatible avec</span>
        {[['🛍️', 'Shopify'], ['🛒', 'WooCommerce'], ['🎯', 'YouCan']].map(([icon, name]) => (
          <span key={name} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'var(--card)', border: '1px solid var(--border)',
            padding: '5px 12px', borderRadius: 100,
            fontSize: '0.78rem', color: 'var(--muted)',
          }}>
            <span>{icon}</span> {name}
          </span>
        ))}
      </div>

      {/* Dashboard preview */}
      <div className="animate-fade-up animate-float" style={{
        width: '100%', maxWidth: 800,
        background: 'var(--card)',
        border: '1px solid rgba(247,157,50,0.15)',
        borderRadius: 22,
        padding: '24px',
        animationDelay: '0.5s',
        boxShadow: '0 40px 120px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04), 0 0 60px rgba(247,157,50,0.05)',
      }}>
        {/* Dashboard header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted)', marginLeft: 8 }}>
              MalakiTrack · Tableau de bord
            </span>
          </div>
          <span className="live-badge"><span className="live-dot" />En direct</span>
        </div>

        {/* Metrics row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
          {[
            { icon: <ShoppingBag size={14} />, label: 'Chiffre d\'affaires', value: '1 769 500', currency: 'FCFA', change: '+164,5%', up: true },
            { icon: <Truck size={14} />, label: 'Frais & retours', value: '505 500', currency: 'FCFA', change: '-12,3%', up: false },
            { icon: <TrendingUp size={14} />, label: 'Profit net', value: '1 264 000', currency: 'FCFA', change: '+182,5%', up: true },
          ].map((m, i) => (
            <div key={i} style={{
              background: 'var(--bg3)', border: '1px solid var(--border)',
              borderRadius: 12, padding: '14px 16px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted2)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                {m.icon} {m.label}
              </div>
              <div style={{
                fontFamily: 'Syne, sans-serif', fontWeight: 800,
                fontSize: '1.25rem', marginBottom: 5,
                color: m.up ? 'var(--text)' : 'var(--red)',
              }}>
                {m.value} <span style={{ fontSize: '0.65rem', fontWeight: 400, color: 'var(--muted2)' }}>{m.currency}</span>
              </div>
              <div style={{
                fontSize: '0.72rem', fontWeight: 600,
                color: m.up ? 'var(--green)' : 'var(--red)',
                display: 'flex', alignItems: 'center', gap: 3,
              }}>
                {m.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                {m.change}
              </div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div style={{
          background: 'var(--bg3)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '16px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Évolution du profit — 30 derniers jours
            </span>
            <div style={{ display: 'flex', gap: 14 }}>
              {[['#f79d32', 'CA'], ['#22c55e', 'Profit']].map(([c, l]) => (
                <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.7rem', color: 'var(--muted)' }}>
                  <span style={{ width: 8, height: 2, background: c, borderRadius: 1, display: 'inline-block' }} />{l}
                </span>
              ))}
            </div>
          </div>
          <svg width="100%" height="70" viewBox="0 0 720 70" preserveAspectRatio="none">
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f79d32" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#f79d32" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22c55e" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* CA line */}
            <path d="M0,55 L60,50 L120,52 L180,42 L240,46 L300,32 L360,38 L420,22 L480,28 L540,16 L600,20 L660,10 L720,6" stroke="#f79d32" strokeWidth="2" fill="none" />
            <path d="M0,55 L60,50 L120,52 L180,42 L240,46 L300,32 L360,38 L420,22 L480,28 L540,16 L600,20 L660,10 L720,6 L720,70 L0,70 Z" fill="url(#g1)" />
            {/* Profit line */}
            <path d="M0,62 L60,58 L120,60 L180,52 L240,55 L300,44 L360,48 L420,34 L480,39 L540,28 L600,32 L660,20 L720,16" stroke="#22c55e" strokeWidth="1.5" fill="none" strokeDasharray="4 2" />
            <path d="M0,62 L60,58 L120,60 L180,52 L240,55 L300,44 L360,48 L420,34 L480,39 L540,28 L600,32 L660,20 L720,16 L720,70 L0,70 Z" fill="url(#g2)" />
            {/* Dot */}
            <circle cx="720" cy="6" r="4" fill="#f79d32" />
            <circle cx="720" cy="6" r="8" fill="#f79d32" fillOpacity="0.2" />
          </svg>
        </div>
      </div>

      {/* Bottom trust */}
      <div className="animate-fade-up" style={{
        display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap',
        marginTop: 28, animationDelay: '0.7s',
      }}>
        {['🔒 Données sécurisées', '⚡ Connexion en 30 secondes', '💳 0 F pour démarrer'].map(t => (
          <span key={t} style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
            padding: '5px 14px', borderRadius: 100,
            fontSize: '0.72rem', color: 'var(--muted2)',
          }}>{t}</span>
        ))}
      </div>
    </section>
  )
}
