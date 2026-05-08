'use client'
import { useState, useEffect, useRef } from 'react'
import { CheckCircle } from 'lucide-react'

const tabs = [
  'Boutiques connectées', 'Commandes temps réel', 'Finance & marges',
  'Livraisons', 'SAV & retours', 'Publicités & ROI', 'Clients & WhatsApp',
]

const tabContent: Record<string, { title: string; desc: string; bullets: string[] }> = {
  'Boutiques connectées': {
    title: 'Shopify, WooCommerce, YouCan — en 2 clics',
    desc: 'Connecte tes boutiques en quelques secondes. Toutes tes commandes arrivent automatiquement dans MalakiTrack. Zéro copier-coller, zéro Excel.',
    bullets: [
      'Synchronisation automatique en temps réel',
      'Multi-boutiques sur un seul dashboard',
      'Historique complet des commandes importé',
      'Mise à jour des stocks synchronisée',
    ],
  },
  'Commandes temps réel': {
    title: 'Toutes tes commandes. Un seul endroit.',
    desc: "Shopify, WhatsApp, appels téléphoniques — peu importe la source. Toutes tes commandes sont centralisées et tracées automatiquement.",
    bullets: [
      'Statut des commandes en temps réel',
      'Attribution automatique aux livreurs',
      'Alertes sur commandes bloquées',
      'Historique client complet',
    ],
  },
  'Finance & marges': {
    title: 'Ton vrai profit, enfin visible',
    desc: 'MalakiTrack calcule ton profit net après frais de livraison, retours, commissions et pub. Plus jamais de surprise en fin de mois.',
    bullets: [
      'Profit net par commande et par produit',
      'Déduction automatique des frais livreurs',
      'Calcul des retours et remboursements',
      'Export comptable mensuel',
    ],
  },
  'Livraisons': {
    title: 'Gère tes livreurs comme un pro',
    desc: "Suis chaque colis en temps réel. Compare les taux de livraison par livreur. Identifie celui qui te coûte le plus en retours.",
    bullets: [
      'Dashboard livreurs avec taux de succès',
      'Coût réel par livraison calculé',
      'Alertes sur retards et échecs',
      'Comparatif livreurs automatique',
    ],
  },
  'SAV & retours': {
    title: 'Maîtrise tes retours COD',
    desc: "Les retours COD sont le fléau du e-commerce africain. MalakiTrack les traque, les analyse et te donne les leviers pour les réduire.",
    bullets: [
      'Taux de retour par produit et livreur',
      'Raisons de retour catégorisées',
      'Impact financier calculé en temps réel',
      'Alertes automatiques sur pics de retours',
    ],
  },
  'Publicités & ROI': {
    title: 'Facebook Ads : rentable ou pas ?',
    desc: "Connecte ton compte pub et vois immédiatement quelles campagnes rapportent et lesquelles brûlent ton budget. ROAS calculé automatiquement.",
    bullets: [
      'ROAS par campagne et par pub',
      'Coût par commande livré (réel)',
      'Budget optimisation automatique',
      'Alertes sur campagnes déficitaires',
    ],
  },
  'Clients & WhatsApp': {
    title: 'Fidélise et relance tes clients',
    desc: 'Centralise ta base clients. Relance automatiquement les paniers abandonnés via WhatsApp. Suis la valeur vie client (LTV) en temps réel.',
    bullets: [
      'Base clients unifiée toutes boutiques',
      'Relances WhatsApp automatisées',
      'LTV et segments clients',
      'Historique achats complet par client',
    ],
  },
}

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState(tabs[0])
  const sectionRef = useRef<HTMLDivElement>(null)
  const content = tabContent[activeTab]

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="features" style={{ padding: '100px 5%', background: 'var(--bg2)' }}>
      <div className="reveal" style={{ textAlign: 'center', marginBottom: 48 }}>
        <div className="section-tag">La solution</div>
        <h2 style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800,
          fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, marginBottom: 14,
        }}>
          Tout ce dont tu as besoin.<br />
          <span className="text-gradient">En un seul endroit.</span>
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '1rem', maxWidth: 520, margin: '0 auto' }}>
          Tes commandes, pub, livreurs, retours et finances. Centralisés, analysés, actionnables.
        </p>
      </div>

      {/* Tabs */}
      <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 40 }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            background: activeTab === tab ? 'var(--amber-dim)' : 'var(--card)',
            border: `1px solid ${activeTab === tab ? 'rgba(247,157,50,0.3)' : 'var(--border)'}`,
            color: activeTab === tab ? 'var(--amber)' : 'var(--muted)',
            fontSize: '0.8rem', fontWeight: 500,
            padding: '8px 16px', borderRadius: 100,
            cursor: 'pointer', transition: 'all 0.2s',
            fontFamily: 'DM Sans, sans-serif',
          }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Feature showcase */}
      <div className="reveal" style={{
        background: 'var(--card)', border: '1px solid var(--border2)',
        borderRadius: 22, padding: '36px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 36, alignItems: 'center',
      }} className="reveal features-showcase">
        <div>
          <h3 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: '1.5rem', marginBottom: 14, lineHeight: 1.3,
          }}>{content.title}</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: 24 }}>
            {content.desc}
          </p>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {content.bullets.map(b => (
              <li key={b} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.875rem', color: 'var(--muted)' }}>
                <CheckCircle size={15} color="var(--amber)" style={{ flexShrink: 0, marginTop: 2 }} />
                {b}
              </li>
            ))}
          </ul>
          <a href="/auth/signup" className="btn-amber" style={{ marginTop: 28, padding: '12px 24px', fontSize: '0.85rem', display: 'inline-flex' }}>
            Commencer gratuitement →
          </a>
        </div>

        {/* AI Score Widget */}
        <div style={{
          background: 'var(--bg3)', border: '1px solid var(--border)',
          borderRadius: 16, padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--muted2)', marginBottom: 2 }}>Produit analysé</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem' }}>Blender nomade Pro X</div>
            </div>
            <span style={{
              background: 'rgba(124,111,247,0.12)', color: '#a78bfa',
              fontSize: '0.62rem', fontWeight: 800, padding: '3px 8px',
              borderRadius: 5, letterSpacing: '0.06em',
            }}>IA</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: '2.8rem', color: 'var(--red)' }}>24</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--muted2)' }}>/ 100</span>
          </div>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            background: 'var(--red-dim)', color: 'var(--red)',
            fontSize: '0.72rem', fontWeight: 600, padding: '3px 10px',
            borderRadius: 5, marginBottom: 16,
          }}>⚠ À améliorer d'urgence</div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted2)', marginBottom: 6 }}>
              Ce qui ne va pas
            </div>
            {['Marge trop faible (8% seulement)', '38% d\'échecs de livraison', 'ROI pub négatif : -0.3x'].map(item => (
              <div key={item} style={{ fontSize: '0.75rem', color: 'var(--muted)', padding: '4px 0', display: 'flex', gap: 6 }}>
                <span style={{ color: 'var(--red)' }}>·</span>{item}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted2)', marginBottom: 6 }}>
              Ce que tu dois faire
            </div>
            {['Augmenter le prix de 2 500 FCFA', 'Changer de livreur → essaie Colissimo BJ', 'Stopper la campagne #4 immédiatement'].map(item => (
              <div key={item} style={{ fontSize: '0.75rem', color: 'var(--muted)', padding: '4px 0', display: 'flex', gap: 6 }}>
                <span style={{ color: 'var(--green)' }}>✓</span>{item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .features-showcase { grid-template-columns: 1fr 1fr; }
        @media (max-width: 900px) { .features-showcase { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
