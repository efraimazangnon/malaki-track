'use client'
import { useEffect, useRef } from 'react'

const problems = [
  {
    num: '01',
    icon: '💸',
    title: 'Ton profit réel est introuvable',
    desc: "COD, retours, frais livreurs, pub Facebook... Tu vois ton chiffre de ventes — jamais ce qui reste vraiment dans ta poche à la fin du mois.",
  },
  {
    num: '02',
    icon: '🎯',
    title: 'Tes campagnes Facebook : rentables ou pas ?',
    desc: "Tu dépenses en pub chaque jour. Mais quelle campagne rapporte ? Quelle pub te fait perdre de l'argent ? Sans données claires, tu devines.",
  },
  {
    num: '03',
    icon: '📦',
    title: 'Tes commandes arrivent de partout',
    desc: "Shopify d'un côté, WhatsApp de l'autre, livreurs dans Excel. Tu passes plus de temps à assembler qu'à piloter ton business.",
  },
]

export default function ProblemSection() {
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
    <section ref={sectionRef} style={{ padding: '100px 5%', background: 'var(--bg)' }}>
      <div className="reveal" style={{ maxWidth: 600 }}>
        <div className="section-tag">Le problème</div>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          lineHeight: 1.15, marginBottom: 14,
        }}>
          Tu vends tous les jours.<br />
          <span className="text-gradient">Mais tu ne sais pas ce que tu gagnes.</span>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '1rem', lineHeight: 1.7 }}>
          La plupart des e-commerçants africains naviguent à l'aveugle. On change ça.
        </p>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 20, marginTop: 56,
      }} className="problems-grid">
        {problems.map((p, i) => (
          <div key={p.num} className={`reveal card-dark reveal-delay-${i}`} style={{ padding: '28px 26px' }}>
            <div style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 800,
              fontSize: '3.5rem', color: 'rgba(247,157,50,0.08)',
              lineHeight: 1, marginBottom: 14,
            }}>{p.num}</div>
            <div style={{ fontSize: '1.6rem', marginBottom: 12 }}>{p.icon}</div>
            <h3 style={{
              fontFamily: 'Syne, sans-serif', fontWeight: 700,
              fontSize: '1rem', marginBottom: 10, lineHeight: 1.4,
            }}>{p.title}</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--muted)', lineHeight: 1.75 }}>{p.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) { .problems-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 1024px) { .problems-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </section>
  )
}
