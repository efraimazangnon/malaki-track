'use client'
import { useEffect, useRef } from 'react'

const chatMessages = [
  { from: 'user', text: 'Bonjour Mala, donne-moi mon rapport du jour 📊' },
  {
    from: 'bot',
    text: '📈 Rapport du 7 mai 2025\n\nCA : 284 500 FCFA\nProfit net : 198 200 FCFA\nCommandes : 12 (9 livrées · 3 en cours)\nTaux livraison : 75% ✅\n\nTa meilleure heure : 14h–17h 🔥',
  },
  { from: 'user', text: 'Quelle est ma meilleure campagne ce mois ?' },
  {
    from: 'bot',
    text: '🎯 Campagne #3 — Blender Pro\n\nDépense pub : 45 000 FCFA\nCA généré : 312 000 FCFA\nROI : +593% 🚀\n\nCampagne #1 perd de l\'argent. Je te conseille de la couper.',
  },
]

const features = [
  {
    emoji: '🛒',
    title: 'Prend les commandes automatiquement',
    desc: 'Mala répond 24h/24 et enregistre chaque commande dans MalakiTrack sans aucune action de ta part.',
  },
  {
    emoji: '📊',
    title: 'Ton conseiller business personnel',
    desc: 'Tape « Rapport » et reçois immédiatement ton CA, profit et taux de livraison directement sur WhatsApp.',
  },
  {
    emoji: '🔔',
    title: 'Alertes intelligentes en temps réel',
    desc: 'Mala te prévient en cas de livraison réussie, retour COD ou anomalie sur tes campagnes pub.',
  },
]

export default function WhatsAppSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="ai" style={{ padding: '100px 5%', background: 'var(--bg)' }}>
      <div className="reveal">
        <div className="section-tag">Assistant IA WhatsApp</div>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15,
          marginBottom: 14, maxWidth: 580,
        }}>
          Ton assistant <span className="text-gradient">Mala</span>.<br />
          Il vend pendant que tu dors.
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.7, maxWidth: 480, marginBottom: 0 }}>
          Connecte MalakiTrack à WhatsApp. L'IA Mala gère les commandes, répond aux clients et t'envoie des rapports en temps réel.
        </p>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 52, marginTop: 60, alignItems: 'center',
      }} className="wapp-grid">
        {/* Features */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {features.map((f, i) => (
            <div key={f.title} className={`reveal card-dark reveal-delay-${i}`} style={{ padding: '20px 22px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
              <div style={{
                width: 40, height: 40, flexShrink: 0,
                background: 'var(--amber-dim)', border: '1px solid var(--amber-border)',
                borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.2rem',
              }}>{f.emoji}</div>
              <div>
                <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', marginBottom: 5 }}>{f.title}</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chat UI */}
        <div className="reveal" style={{
          background: '#0d1f10',
          border: '1px solid rgba(37,211,102,0.15)',
          borderRadius: 22, overflow: 'hidden',
          boxShadow: '0 24px 80px rgba(0,0,0,0.4)',
        }}>
          {/* Header */}
          <div style={{
            background: '#152019', padding: '14px 20px',
            display: 'flex', alignItems: 'center', gap: 12,
            borderBottom: '1px solid rgba(37,211,102,0.1)',
          }}>
            <div style={{
              width: 40, height: 40,
              background: 'linear-gradient(135deg, #f79d32, #f97316)',
              borderRadius: '50%', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontFamily: 'Syne, sans-serif',
              fontWeight: 800, fontSize: '0.9rem', color: '#0c0a07',
            }}>M</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>Mala · Assistant MalakiTrack</div>
              <div style={{ fontSize: '0.7rem', color: '#25D366' }}>● En ligne · répond en quelques secondes</div>
            </div>
          </div>

          {/* Messages */}
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginBottom: 4 }}>Aujourd'hui</div>
            {chatMessages.map((msg, i) => (
              <div key={i} style={{
                alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '88%',
              }}>
                <div style={{
                  background: msg.from === 'user' ? '#1e3a22' : '#1a2d1e',
                  borderRadius: msg.from === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  padding: '10px 14px',
                  fontSize: '0.78rem', lineHeight: 1.65,
                  color: 'var(--text)',
                  whiteSpace: 'pre-line',
                  border: msg.from === 'bot' ? '1px solid rgba(37,211,102,0.08)' : 'none',
                }}>
                  {msg.text}
                </div>
                <div style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.2)', marginTop: 3, textAlign: msg.from === 'user' ? 'right' : 'left' }}>
                  {['14:32', '14:32', '14:33', '14:33'][i]}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div style={{
            padding: '12px 16px',
            borderTop: '1px solid rgba(37,211,102,0.08)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              flex: 1, background: '#1a2d1e', borderRadius: 100,
              padding: '9px 16px', fontSize: '0.78rem', color: 'rgba(255,255,255,0.25)',
              border: '1px solid rgba(37,211,102,0.08)',
            }}>Tape un message...</div>
            <div style={{
              width: 34, height: 34,
              background: '#25D366', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.9rem', cursor: 'pointer',
            }}>↑</div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .wapp-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
