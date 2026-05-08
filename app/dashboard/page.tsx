'use client'
import { useState } from 'react'
import { TrendingUp, TrendingDown, ShoppingBag, Truck, Megaphone, Users, Package, AlertCircle, CheckCircle, Clock, ChevronDown, Bell, Settings, LogOut, Zap } from 'lucide-react'
import Link from 'next/link'

const metrics = [
  { icon: <ShoppingBag size={16} />, label: "Chiffre d'affaires", value: "1 769 500", currency: "FCFA", change: "+164,5%", up: true, sub: "vs mois dernier" },
  { icon: <TrendingDown size={16} />, label: "Dépenses totales", value: "505 500", currency: "FCFA", change: "-12,3%", up: false, sub: "Pub + livraisons" },
  { icon: <TrendingUp size={16} />, label: "Profit net", value: "1 264 000", currency: "FCFA", change: "+182,5%", up: true, sub: "Ce mois-ci" },
  { icon: <Truck size={16} />, label: "Taux de livraison", value: "74%", currency: "", change: "+8%", up: true, sub: "156 sur 211" },
  { icon: <Package size={16} />, label: "Commandes", value: "211", currency: "", change: "+47", up: true, sub: "Ce mois" },
  { icon: <Megaphone size={16} />, label: "ROI pub Facebook", value: "4.2x", currency: "", change: "+0.8x", up: true, sub: "ROAS moyen" },
]

const orders = [
  { id: "#3421", client: "Ama Sokpon", product: "Blender Pro X", amount: "24 500", status: "livré", livreur: "Colissimo BJ", date: "07/05" },
  { id: "#3420", client: "Remi Dossou", product: "Presse-fruits électrique", amount: "18 000", status: "en cours", livreur: "DHL Express", date: "07/05" },
  { id: "#3419", client: "Fatou Diallo", product: "Kit cuisine pro", amount: "62 000", status: "retour", livreur: "Colissimo BJ", date: "06/05" },
  { id: "#3418", client: "Koffi Mensah", product: "Blender Pro X", amount: "24 500", status: "livré", livreur: "DHL Express", date: "06/05" },
  { id: "#3417", client: "Aminata Barry", product: "Presse-fruits électrique", amount: "18 000", status: "livré", livreur: "Colissimo BJ", date: "06/05" },
]

const products = [
  { name: "Blender Pro X", sold: 48, revenue: "1 176 000", margin: "38%", score: 82, trend: "up" },
  { name: "Presse-fruits électrique", sold: 31, revenue: "558 000", margin: "42%", score: 91, trend: "up" },
  { name: "Kit cuisine pro", sold: 12, revenue: "744 000", margin: "9%", score: 24, trend: "down" },
  { name: "Mixeur portable", sold: 28, revenue: "420 000", margin: "31%", score: 67, trend: "up" },
]

const campaigns = [
  { name: "Blender Pro — Vidéo", spend: "45 000", revenue: "312 000", roas: "6.9x", orders: 28, status: "active" },
  { name: "Kit cuisine — Carousel", spend: "38 000", revenue: "22 000", roas: "0.6x", orders: 4, status: "stop" },
  { name: "Presse-fruits — Image", spend: "21 000", revenue: "98 000", roas: "4.7x", orders: 18, status: "active" },
]

const statusColors: Record<string, string> = {
  livré: '#22c55e', 'en cours': '#f79d32', retour: '#ef4444',
}
const statusBg: Record<string, string> = {
  livré: 'rgba(34,197,94,0.1)', 'en cours': 'rgba(247,157,50,0.1)', retour: 'rgba(239,68,68,0.1)',
}

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<'apercu' | 'commandes' | 'produits' | 'pub'>('apercu')
  const [period, setPeriod] = useState('Ce mois')

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', fontFamily: 'DM Sans, sans-serif' }}>
      {/* Sidebar */}
      <aside style={{
        position: 'fixed', top: 0, left: 0, bottom: 0, width: 230,
        background: 'var(--bg2)', borderRight: '1px solid var(--border)',
        display: 'flex', flexDirection: 'column', zIndex: 50,
        padding: '0 0 20px',
      }}>
        {/* Logo */}
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
            <div style={{
              width: 30, height: 30,
              background: 'linear-gradient(135deg, #f79d32, #f97316)',
              borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={15} color="#0c0a07" fill="#0c0a07" />
            </div>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1rem', color: '#f5f0e8' }}>
              Malaki<span style={{ color: '#f79d32' }}>Track</span>
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[
            { icon: '📊', label: 'Tableau de bord', tab: 'apercu' },
            { icon: '📦', label: 'Commandes', tab: 'commandes' },
            { icon: '🏪', label: 'Produits', tab: 'produits' },
            { icon: '📣', label: 'Publicités', tab: 'pub' },
            { icon: '🚚', label: 'Livreurs', tab: null },
            { icon: '👥', label: 'Clients', tab: null },
            { icon: '💰', label: 'Finance', tab: null },
            { icon: '⚙️', label: 'Paramètres', tab: null },
          ].map(item => (
            <button key={item.label}
              onClick={() => item.tab && setActiveTab(item.tab as typeof activeTab)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', borderRadius: 10, border: 'none',
                background: activeTab === item.tab ? 'var(--amber-dim)' : 'none',
                color: activeTab === item.tab ? 'var(--amber)' : 'var(--muted)',
                cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                fontSize: '0.85rem', fontWeight: activeTab === item.tab ? 600 : 400,
                transition: 'all 0.2s', textAlign: 'left', width: '100%',
                borderLeft: activeTab === item.tab ? '2px solid var(--amber)' : '2px solid transparent',
              }}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '14px 16px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg, #f79d32, #f97316)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '0.85rem', color: '#0c0a07', flexShrink: 0,
          }}>K</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: '0.8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Koffi Mensah</div>
            <div style={{ fontSize: '0.68rem', color: 'var(--muted2)' }}>Plan Pro · Actif</div>
          </div>
          <LogOut size={15} style={{ color: 'var(--muted2)', cursor: 'pointer', flexShrink: 0 }} />
        </div>
      </aside>

      {/* Main content */}
      <main style={{ marginLeft: 230, padding: '0 0 40px' }}>
        {/* Top bar */}
        <div style={{
          padding: '16px 28px', borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'var(--bg2)', position: 'sticky', top: 0, zIndex: 40,
        }}>
          <div>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.15rem', marginBottom: 2 }}>Tableau de bord</h1>
            <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>Boutique Shopify · Dernière sync il y a 3 min</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* Period picker */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'var(--card)', border: '1px solid var(--border2)',
              padding: '8px 14px', borderRadius: 9, cursor: 'pointer', fontSize: '0.82rem', color: 'var(--text)',
            }}>
              📅 {period} <ChevronDown size={14} style={{ color: 'var(--muted2)' }} />
            </div>
            {/* Bell */}
            <div style={{
              width: 36, height: 36,
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', position: 'relative',
            }}>
              <Bell size={16} color="var(--muted)" />
              <span style={{
                position: 'absolute', top: 6, right: 6,
                width: 8, height: 8, background: 'var(--amber)', borderRadius: '50%',
                border: '2px solid var(--bg2)',
              }} />
            </div>
            <span className="live-badge"><span className="live-dot" />Sync en direct</span>
          </div>
        </div>

        <div style={{ padding: '28px' }}>
          {/* Tab nav */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 28 }}>
            {[
              { key: 'apercu', label: '📊 Aperçu' },
              { key: 'commandes', label: '📦 Commandes' },
              { key: 'produits', label: '🏪 Produits' },
              { key: 'pub', label: '📣 Publicités' },
            ].map(t => (
              <button key={t.key} onClick={() => setActiveTab(t.key as typeof activeTab)} style={{
                padding: '8px 18px', borderRadius: 9, border: 'none', cursor: 'pointer',
                background: activeTab === t.key ? 'var(--amber-dim)' : 'var(--card)',
                color: activeTab === t.key ? 'var(--amber)' : 'var(--muted)',
                fontSize: '0.82rem', fontWeight: activeTab === t.key ? 700 : 400,
                fontFamily: 'Syne, sans-serif', transition: 'all 0.2s',
                border: `1px solid ${activeTab === t.key ? 'rgba(247,157,50,0.3)' : 'var(--border)'}`,
              }}>{t.label}</button>
            ))}
          </div>

          {/* ── APERÇU ── */}
          {activeTab === 'apercu' && (
            <>
              {/* Metrics grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
                {metrics.map((m, i) => (
                  <div key={i} style={{
                    background: 'var(--card)', border: '1px solid var(--border)',
                    borderRadius: 14, padding: '18px 20px',
                    transition: 'all 0.2s',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--muted2)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {m.icon} {m.label}
                      </div>
                      <span style={{
                        display: 'flex', alignItems: 'center', gap: 3,
                        fontSize: '0.72rem', fontWeight: 700,
                        color: m.up ? 'var(--green)' : 'var(--red)',
                        background: m.up ? 'var(--green-dim)' : 'var(--red-dim)',
                        padding: '2px 8px', borderRadius: 5,
                      }}>
                        {m.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                        {m.change}
                      </span>
                    </div>
                    <div style={{
                      fontFamily: 'Syne, sans-serif', fontWeight: 900,
                      fontSize: '1.6rem', lineHeight: 1.1, marginBottom: 4,
                    }}>
                      {m.value}
                      {m.currency && <span style={{ fontSize: '0.7rem', fontWeight: 400, color: 'var(--muted2)', marginLeft: 4 }}>{m.currency}</span>}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted2)' }}>{m.sub}</div>
                  </div>
                ))}
              </div>

              {/* Chart + Top products */}
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 20, marginBottom: 28 }}>
                {/* Chart */}
                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <div>
                      <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', marginBottom: 2 }}>Évolution du profit</h3>
                      <p style={{ fontSize: '0.72rem', color: 'var(--muted2)' }}>30 derniers jours</p>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      {[['#f79d32', 'CA'], ['#22c55e', 'Profit'], ['#ef4444', 'Dépenses']].map(([c, l]) => (
                        <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.68rem', color: 'var(--muted)' }}>
                          <span style={{ width: 8, height: 2, background: c, borderRadius: 1, display: 'inline-block' }} />{l}
                        </span>
                      ))}
                    </div>
                  </div>
                  <svg width="100%" height="120" viewBox="0 0 600 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="dash-g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f79d32" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#f79d32" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="dash-g2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0,90 L50,80 L100,85 L150,65 L200,70 L250,50 L300,58 L350,35 L400,42 L450,22 L500,28 L550,12 L600,8" stroke="#f79d32" strokeWidth="2" fill="none" />
                    <path d="M0,90 L50,80 L100,85 L150,65 L200,70 L250,50 L300,58 L350,35 L400,42 L450,22 L500,28 L550,12 L600,8 L600,120 L0,120 Z" fill="url(#dash-g1)" />
                    <path d="M0,100 L50,94 L100,97 L150,80 L200,85 L250,68 L300,74 L350,52 L400,60 L450,40 L500,46 L550,28 L600,22" stroke="#22c55e" strokeWidth="1.5" fill="none" strokeDasharray="4 2" />
                    <path d="M0,100 L50,94 L100,97 L150,80 L200,85 L250,68 L300,74 L350,52 L400,60 L450,40 L500,46 L550,28 L600,22 L600,120 L0,120 Z" fill="url(#dash-g2)" />
                    <path d="M0,108 L50,104 L100,106 L150,100 L200,102 L250,96 L300,98 L350,90 L400,93 L450,86 L500,88 L550,80 L600,76" stroke="#ef4444" strokeWidth="1" fill="none" strokeOpacity="0.5" />
                    {/* X labels */}
                    {['1 mai', '8 mai', '15 mai', '22 mai', '29 mai'].map((l, i) => (
                      <text key={l} x={i * 150} y="118" fontSize="9" fill="rgba(255,255,255,0.2)" fontFamily="DM Sans">{l}</text>
                    ))}
                  </svg>
                </div>

                {/* Alerts */}
                <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px' }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', marginBottom: 16 }}>Alertes IA</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { type: 'warn', icon: '⚠', msg: 'Kit cuisine pro — Marge < 10%', action: 'Voir le score' },
                      { type: 'bad', icon: '🛑', msg: 'Campagne #2 — ROI négatif 0.6x', action: 'Stopper' },
                      { type: 'good', icon: '✅', msg: '48 commandes livrées aujourd\'hui', action: 'Voir tout' },
                      { type: 'info', icon: '💡', msg: 'Blender Pro — Augmenter le stock', action: 'Analyser' },
                    ].map(a => (
                      <div key={a.msg} style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '10px 12px', borderRadius: 10,
                        background: a.type === 'bad' ? 'var(--red-dim)' : a.type === 'good' ? 'var(--green-dim)' : 'var(--bg3)',
                        border: `1px solid ${a.type === 'bad' ? 'rgba(239,68,68,0.2)' : a.type === 'good' ? 'rgba(34,197,94,0.2)' : 'var(--border)'}`,
                      }}>
                        <span style={{ fontSize: '0.9rem', flexShrink: 0 }}>{a.icon}</span>
                        <span style={{ flex: 1, fontSize: '0.75rem', color: 'var(--muted)', lineHeight: 1.4 }}>{a.msg}</span>
                        <button style={{
                          background: 'none', border: 'none', cursor: 'pointer',
                          color: 'var(--amber)', fontSize: '0.68rem', fontWeight: 700,
                          fontFamily: 'Syne, sans-serif', whiteSpace: 'nowrap', padding: 0,
                        }}>{a.action}</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent orders preview */}
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem' }}>Dernières commandes</h3>
                  <button onClick={() => setActiveTab('commandes')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--amber)', fontSize: '0.78rem', fontWeight: 600, fontFamily: 'Syne, sans-serif' }}>Voir tout →</button>
                </div>
                <OrderTable orders={orders.slice(0, 3)} />
              </div>
            </>
          )}

          {/* ── COMMANDES ── */}
          {activeTab === 'commandes' && (
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem' }}>Commandes</h2>
                <div style={{ display: 'flex', gap: 8 }}>
                  {['Toutes', 'Livrées', 'En cours', 'Retours'].map(f => (
                    <button key={f} style={{
                      padding: '6px 14px', borderRadius: 8, border: '1px solid var(--border)',
                      background: f === 'Toutes' ? 'var(--amber-dim)' : 'var(--bg3)',
                      color: f === 'Toutes' ? 'var(--amber)' : 'var(--muted)',
                      fontSize: '0.75rem', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif',
                    }}>{f}</button>
                  ))}
                </div>
              </div>
              <OrderTable orders={orders} />
            </div>
          )}

          {/* ── PRODUITS ── */}
          {activeTab === 'produits' && (
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '24px' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem', marginBottom: 20 }}>Produits & Scores IA</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {products.map(p => (
                  <div key={p.name} style={{
                    display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 80px',
                    alignItems: 'center', gap: 16,
                    padding: '16px 20px', background: 'var(--bg3)',
                    border: '1px solid var(--border)', borderRadius: 12,
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 2 }}>{p.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)' }}>{p.sold} ventes ce mois</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginBottom: 2 }}>Revenus</div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem' }}>{p.revenue} FCFA</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginBottom: 2 }}>Marge</div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: parseInt(p.margin) < 15 ? 'var(--red)' : 'var(--green)' }}>{p.margin}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginBottom: 6 }}>Score IA</div>
                      <div style={{ width: '100%', height: 6, background: 'var(--bg)', borderRadius: 3, overflow: 'hidden' }}>
                        <div style={{
                          height: '100%', borderRadius: 3,
                          width: `${p.score}%`,
                          background: p.score > 70 ? '#22c55e' : p.score > 40 ? '#f79d32' : '#ef4444',
                        }} />
                      </div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--muted2)', marginTop: 3 }}>{p.score}/100</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: p.trend === 'up' ? 'var(--green)' : 'var(--red)', fontSize: '0.75rem', fontWeight: 600 }}>
                      {p.trend === 'up' ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                      {p.trend === 'up' ? 'En hausse' : 'En baisse'}
                    </div>
                    <button className="btn-ghost-amber" style={{ padding: '6px 12px', fontSize: '0.72rem' }}>Analyser</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PUB ── */}
          {activeTab === 'pub' && (
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '24px' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.1rem', marginBottom: 20 }}>Campagnes Facebook Ads</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {campaigns.map(c => (
                  <div key={c.name} style={{
                    display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 80px',
                    alignItems: 'center', gap: 16,
                    padding: '16px 20px', background: 'var(--bg3)',
                    border: `1px solid ${c.status === 'stop' ? 'rgba(239,68,68,0.2)' : 'var(--border)'}`,
                    borderRadius: 12,
                  }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 2 }}>{c.name}</div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.68rem', fontWeight: 700, color: c.status === 'active' ? 'var(--green)' : 'var(--red)', background: c.status === 'active' ? 'var(--green-dim)' : 'var(--red-dim)', padding: '2px 8px', borderRadius: 5 }}>
                        {c.status === 'active' ? '● Active' : '⛔ Stopper'}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginBottom: 2 }}>Dépense</div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem' }}>{c.spend} FCFA</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginBottom: 2 }}>Revenus générés</div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem' }}>{c.revenue} FCFA</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginBottom: 2 }}>ROAS</div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 900, fontSize: '1rem', color: parseFloat(c.roas) < 1 ? 'var(--red)' : 'var(--green)' }}>{c.roas}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginBottom: 2 }}>Commandes</div>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem' }}>{c.orders}</div>
                    </div>
                    <button className={c.status === 'stop' ? 'btn-amber' : 'btn-ghost-amber'} style={{ padding: '6px 12px', fontSize: '0.72rem', borderRadius: 8 }}>
                      {c.status === 'stop' ? 'Relancer' : 'Modifier'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function OrderTable({ orders }: { orders: typeof import('./page').default extends () => any ? any[] : any[] }) {
  const statusColors: Record<string, string> = { livré: '#22c55e', 'en cours': '#f79d32', retour: '#ef4444' }
  const statusBg: Record<string, string> = { livré: 'rgba(34,197,94,0.1)', 'en cours': 'rgba(247,157,50,0.1)', retour: 'rgba(239,68,68,0.1)' }
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            {['Commande', 'Client', 'Produit', 'Montant', 'Livreur', 'Date', 'Statut'].map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: '0.68rem', fontWeight: 700, color: 'var(--muted2)', textTransform: 'uppercase', letterSpacing: '0.06em', borderBottom: '1px solid var(--border)' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} style={{ borderBottom: '1px solid var(--border)' }}>
              <td style={{ padding: '12px', fontSize: '0.82rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--amber)' }}>{o.id}</td>
              <td style={{ padding: '12px', fontSize: '0.82rem' }}>{o.client}</td>
              <td style={{ padding: '12px', fontSize: '0.82rem', color: 'var(--muted)' }}>{o.product}</td>
              <td style={{ padding: '12px', fontSize: '0.82rem', fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>{o.amount} FCFA</td>
              <td style={{ padding: '12px', fontSize: '0.78rem', color: 'var(--muted)' }}>{o.livreur}</td>
              <td style={{ padding: '12px', fontSize: '0.78rem', color: 'var(--muted2)' }}>{o.date}</td>
              <td style={{ padding: '12px' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: 6,
                  color: statusColors[o.status] || 'var(--muted)',
                  background: statusBg[o.status] || 'var(--bg3)',
                }}>{o.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
