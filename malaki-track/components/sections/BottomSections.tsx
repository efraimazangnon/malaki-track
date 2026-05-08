'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

// ─── HOW IT WORKS ───────────────────────────────────────────────
const steps = [
  { num: '1', duration: '2 minutes', title: 'Connecte ta boutique', desc: 'Shopify, WooCommerce ou YouCan — 2 clics. Tes commandes arrivent automatiquement. Zéro Excel, zéro saisie manuelle.' },
  { num: '2', duration: 'Automatique', title: 'Malaki Track suit tout', desc: 'Commandes, livreurs, frais pub, retours COD. On centralise et calcule ton profit réel au centime près.' },
  { num: '3', duration: 'Chaque jour', title: 'Tu sais enfin quoi faire', desc: 'Quelle campagne couper. Quel livreur coûte trop. Quel produit rapporte. Décisions claires — pas des suppositions.' },
]

// ─── TESTIMONIALS ────────────────────────────────────────────────
const testimonials = [
  {
    initial: 'A', name: 'Aïcha M.', role: "E-commerçante · Cotonou, Bénin",
    color: 'linear-gradient(135deg, #f79d32, #f97316)',
    text: "Avant MalakiTrack, je pensais faire des bénéfices. En réalité, une fois les frais de livraison et les retours déduits, je perdais de l'argent sur 4 produits. MalakiTrack me l'a montré en 5 minutes.",
  },
  {
    initial: 'K', name: 'Koffi D.', role: "Gérant multi-boutiques · Abidjan, Côte d'Ivoire",
    color: 'linear-gradient(135deg, #22c55e, #f79d32)',
    text: "L'analyse de mes campagnes Facebook m'a permis de couper 60 000 FCFA de dépenses inutiles. Je pilote enfin avec des chiffres réels. Le ROI de MalakiTrack est énorme.",
  },
  {
    initial: 'F', name: 'Fatou S.', role: "Boutique beauté · Lomé, Togo",
    color: 'linear-gradient(135deg, #f79d32, #a78bfa)',
    text: "L'assistant WhatsApp Mala a transformé mon SAV. Il prend les commandes la nuit et me les transmet le matin. J'ai gagné 3h par jour facilement.",
  },
  {
    initial: 'O', name: 'Omar B.', role: "Drop-shipping · Dakar, Sénégal",
    color: 'linear-gradient(135deg, #3b82f6, #f79d32)',
    text: "Le score IA par produit est incroyable. J'ai arrêté 3 produits déficitaires que je pensais rentables. Mes marges ont augmenté de 34% en un mois.",
  },
]

// ─── PRICING ────────────────────────────────────────────────────
const plans = [
  {
    name: 'Starter', price: '5 000', period: '/mois',
    highlight: false,
    features: ['1 boutique connectée', '500 commandes/mois', 'Dashboard analytics', 'Assistant Mala WhatsApp', 'Support par email'],
    cta: 'Commencer gratuitement',
    ctaHref: '/auth/signup',
  },
  {
    name: 'Pro', price: '15 000', period: '/mois',
    highlight: true,
    badge: 'Populaire',
    features: ['3 boutiques connectées', '2 000 commandes/mois', 'Score IA par produit', 'Analyse ROI Facebook Ads', 'Gestion livreurs avancée', 'Support prioritaire'],
    cta: 'Commencer →',
    ctaHref: '/auth/signup',
  },
  {
    name: 'Business', price: '35 000', period: '/mois',
    highlight: false,
    features: ['Boutiques illimitées', 'Commandes illimitées', 'API complète', 'Rapports personnalisés', 'Onboarding dédié', 'Support 24/7 WhatsApp'],
    cta: "Contacter l'équipe",
    ctaHref: '#contact',
  },
]

// ─── STATS ──────────────────────────────────────────────────────
const stats = [
  { val: '3', desc: 'Plateformes compatibles (Shopify, WooCommerce, YouCan)' },
  { val: '100%', desc: 'Visibilité sur ton profit réel en temps réel' },
  { val: '30s', desc: 'Pour connecter ta boutique et voir ton profit' },
  { val: '1', desc: 'Seul endroit pour tout piloter' },
  { val: '0 F', desc: 'Pour démarrer et connecter ta boutique' },
]

export default function BottomSections() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [pricingMode, setPricingMode] = useState<'forfait' | 'unite'>('forfait')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef}>

      {/* ── HOW IT WORKS ── */}
      <section id="how" style={{ padding: '100px 5%', background: 'var(--bg2)' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-tag">Comment ça marche</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
            3 étapes pour <span className="text-gradient">tout piloter</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="steps-grid">
          {steps.map((s, i) => (
            <div key={s.num} className={`reveal card-dark reveal-delay-${i}`} style={{ padding: '32px 28px', position: 'relative' }}>
              <div style={{
                width: 32, height: 32, marginBottom: 18,
                background: 'var(--amber-dim)', border: '1px solid var(--amber-border)',
                borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '0.82rem', color: 'var(--amber)',
              }}>{s.num}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', fontWeight: 500, marginBottom: 10 }}>⏱ {s.duration}</div>
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.75 }}>{s.desc}</p>
              {i < steps.length - 1 && (
                <div style={{
                  position: 'absolute', right: -14, top: '50%', transform: 'translateY(-50%)',
                  color: 'var(--muted2)', fontSize: '1.2rem', zIndex: 1,
                }} className="step-arrow">→</div>
              )}
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 768px) { .steps-grid { grid-template-columns: 1fr !important; } .step-arrow { display: none !important; } }
          @media (max-width: 1024px) and (min-width: 769px) { .steps-grid { grid-template-columns: 1fr 1fr !important; } }
        `}</style>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={{ padding: '100px 5%', background: 'var(--bg)' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 60 }}>
          <div className="section-tag">Témoignages</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15 }}>
            Ils pilotent avec <span className="text-gradient">des données réelles</span>
          </h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }} className="testi-grid">
          {testimonials.map((t, i) => (
            <div key={t.name} className={`reveal card-dark reveal-delay-${i % 2}`} style={{ padding: '28px' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '2.5rem', color: 'var(--amber)', lineHeight: 1, marginBottom: -4 }}>"</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: '50%',
                  background: t.color, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontFamily: 'Syne, sans-serif',
                  fontWeight: 700, fontSize: '0.9rem', color: '#0c0a07', flexShrink: 0,
                }}>{t.initial}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted2)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <style>{`@media (max-width: 768px) { .testi-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* ── STATS ── */}
      <div style={{
        background: 'var(--bg2)', borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)', padding: '52px 5%',
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24, textAlign: 'center' }} className="stats-grid">
          {stats.map(s => (
            <div key={s.val}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: 'var(--amber)' }}>{s.val}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 6, lineHeight: 1.55 }}>{s.desc}</div>
            </div>
          ))}
        </div>
        <style>{`
          @media (max-width: 768px) { .stats-grid { grid-template-columns: repeat(3, 1fr) !important; } }
          @media (max-width: 480px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        `}</style>
      </div>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ padding: '100px 5%', background: 'var(--bg)' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
          <div className="section-tag">Tarifs</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, marginBottom: 14 }}>
            Simple. <span className="text-gradient">Transparent.</span>
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: 440, margin: '0 auto 36px' }}>
            Paiement à l'utilisation ou forfait mensuel. Commence gratuitement — aucune carte requise.
          </p>
          {/* Toggle */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 100, padding: 4, margin: '0 auto', width: 'fit-content',
          }}>
            {(['forfait', 'unite'] as const).map(mode => (
              <button key={mode} onClick={() => setPricingMode(mode)} style={{
                padding: '8px 22px', borderRadius: 100, border: 'none', cursor: 'pointer',
                fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.8rem',
                background: pricingMode === mode ? 'linear-gradient(135deg, #f79d32, #f97316)' : 'none',
                color: pricingMode === mode ? '#0c0a07' : 'var(--muted)',
                transition: 'all 0.2s',
              }}>
                {mode === 'forfait' ? 'Forfaits' : 'À l\'unité'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="pricing-grid">
          {plans.map((plan, i) => (
            <div key={plan.name} className={`reveal card-dark reveal-delay-${i}`} style={{
              padding: '28px', position: 'relative',
              border: plan.highlight ? '1px solid rgba(247,157,50,0.35)' : '1px solid var(--border)',
              borderRadius: 20,
            }}>
              {plan.badge && (
                <div style={{
                  position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #f79d32, #f97316)',
                  color: '#0c0a07', fontFamily: 'Syne, sans-serif', fontWeight: 800,
                  fontSize: '0.65rem', padding: '4px 14px', borderRadius: 100,
                  textTransform: 'uppercase', letterSpacing: '0.06em',
                }}>{plan.badge}</div>
              )}
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.8rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>{plan.name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: '2.2rem' }}>{plan.price}</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--muted2)' }}>FCFA{plan.period}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted2)', marginBottom: 24 }}>Jusqu'à 30% d'économies · 30 jours de validité</div>
              <ul style={{ listStyle: 'none', marginBottom: 28, display: 'flex', flexDirection: 'column', gap: 0 }}>
                {plan.features.map(f => (
                  <li key={f} style={{
                    fontSize: '0.82rem', color: 'var(--muted)', padding: '8px 0',
                    borderBottom: '1px solid var(--border)', display: 'flex', gap: 8,
                  }}>
                    <span style={{ color: 'var(--green)', fontWeight: 700 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href={plan.ctaHref}
                className={plan.highlight ? 'btn-amber' : 'btn-outline-light'}
                style={{ width: '100%', justifyContent: 'center', padding: '12px 20px', fontSize: '0.85rem', display: 'flex' }}
              >{plan.cta}</Link>
            </div>
          ))}
        </div>
        <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--muted2)', marginTop: 24 }}>
          Pas de carte requise · 1 000 FCFA offerts à l'inscription · Annulable à tout moment
        </p>
        <style>{`@media (max-width: 900px) { .pricing-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* ── CTA BANNER ── */}
      <div style={{ margin: '0 5% 80px' }}>
        <div className="reveal" style={{
          background: 'linear-gradient(135deg, rgba(247,157,50,0.07) 0%, rgba(249,115,22,0.05) 100%)',
          border: '1px solid rgba(247,157,50,0.18)',
          borderRadius: 26, padding: '64px 48px', textAlign: 'center',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 0%, rgba(247,157,50,0.1) 0%, transparent 60%)',
            pointerEvents: 'none',
          }} />
          <h2 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', lineHeight: 1.15,
            marginBottom: 16, position: 'relative',
          }}>
            Tu vends. MalakiTrack te dit<br />
            <span className="text-gradient">ce que tu gagnes réellement.</span>
          </h2>
          <p style={{ color: 'var(--muted)', maxWidth: 480, margin: '0 auto 32px', position: 'relative', lineHeight: 1.7 }}>
            Connecte ta boutique en 2 minutes. Tes commandes, livreurs et pub centralisés — ton profit visible à chaque instant.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', position: 'relative' }}>
            <Link href="/auth/signup" className="btn-amber" style={{ padding: '14px 30px', fontSize: '0.92rem' }}>
              Commencer gratuitement →
            </Link>
            <a href="#how" className="btn-outline-light" style={{ padding: '14px 24px', fontSize: '0.88rem' }}>
              Voir la démo
            </a>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24, position: 'relative' }}>
            {['🔒 Données sécurisées', '💳 Paiement à l\'utilisation', '🌍 Conçu pour l\'Afrique'].map(t => (
              <span key={t} style={{
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
                padding: '5px 14px', borderRadius: 100, fontSize: '0.72rem', color: 'var(--muted2)',
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}
