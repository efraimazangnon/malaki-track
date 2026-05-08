'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react'

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.email) e.email = 'Email requis'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email invalide'
    if (!form.password) e.password = 'Mot de passe requis'
    else if (form.password.length < 6) e.password = 'Minimum 6 caractères'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    setLoading(true)
    // Simulate API call
    await new Promise(r => setTimeout(r, 1800))
    setLoading(false)
    // In production: redirect to dashboard
    alert('Connexion réussie ! Redirection vers le tableau de bord...')
  }

  return (
    <div style={{
      width: '100%', maxWidth: 440,
      position: 'relative', zIndex: 1,
      animation: 'fadeUp 0.5s ease both',
    }}>
      {/* Card */}
      <div style={{
        background: 'var(--card)',
        border: '1px solid var(--border2)',
        borderRadius: 22,
        padding: '40px 36px',
        boxShadow: '0 40px 100px rgba(0,0,0,0.4)',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52, height: 52,
            background: 'linear-gradient(135deg, #f79d32, #f97316)',
            borderRadius: 15, margin: '0 auto 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(247,157,50,0.3)',
            fontSize: '1.5rem',
          }}>⚡</div>
          <h1 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: '1.6rem', marginBottom: 8, letterSpacing: '-0.01em',
          }}>Bon retour 👋</h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>
            Connecte-toi pour accéder à ton tableau de bord
          </p>
        </div>

        {/* Social login */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          {[
            { icon: '🇬', label: 'Google' },
            { icon: '📘', label: 'Facebook' },
          ].map(s => (
            <button key={s.label} style={{
              flex: 1, padding: '11px 16px',
              background: 'var(--bg3)', border: '1px solid var(--border2)',
              borderRadius: 10, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              color: 'var(--text)', fontSize: '0.82rem', fontWeight: 500,
              fontFamily: 'DM Sans, sans-serif',
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border2)', e.currentTarget.style.background = 'var(--card2)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)', e.currentTarget.style.background = 'var(--bg3)')}
            >
              <span style={{ fontSize: '1rem' }}>{s.icon}</span>
              {s.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          <span style={{ fontSize: '0.72rem', color: 'var(--muted2)', whiteSpace: 'nowrap' }}>ou par email</span>
          <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

          {/* Email */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 8 }}>
              Adresse email
            </label>
            <div style={{ position: 'relative' }}>
              <Mail size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted2)' }} />
              <input
                type="email"
                placeholder="toi@example.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="input-field"
                style={{ paddingLeft: 42, borderColor: errors.email ? 'var(--red)' : undefined }}
              />
            </div>
            {errors.email && <p style={{ color: 'var(--red)', fontSize: '0.72rem', marginTop: 5 }}>{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted)' }}>Mot de passe</label>
              <a href="#" style={{ fontSize: '0.78rem', color: 'var(--amber)', textDecoration: 'none' }}>
                Mot de passe oublié ?
              </a>
            </div>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted2)' }} />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                className="input-field"
                style={{ paddingLeft: 42, paddingRight: 44, borderColor: errors.password ? 'var(--red)' : undefined }}
              />
              <button
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted2)', padding: 0,
                }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password && <p style={{ color: 'var(--red)', fontSize: '0.72rem', marginTop: 5 }}>{errors.password}</p>}
          </div>

          {/* Remember */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              type="checkbox"
              id="remember"
              checked={form.remember}
              onChange={e => setForm(f => ({ ...f, remember: e.target.checked }))}
              style={{ width: 16, height: 16, accentColor: '#f79d32', cursor: 'pointer' }}
            />
            <label htmlFor="remember" style={{ fontSize: '0.82rem', color: 'var(--muted)', cursor: 'pointer' }}>
              Se souvenir de moi
            </label>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="btn-amber"
            style={{
              padding: '13px 20px', fontSize: '0.9rem', borderRadius: 10,
              opacity: loading ? 0.8 : 1, cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading
              ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Connexion...</>
              : <><ArrowRight size={16} /> Se connecter</>
            }
          </button>
        </div>

        {/* Sign up link */}
        <p style={{ textAlign: 'center', marginTop: 24, fontSize: '0.85rem', color: 'var(--muted)' }}>
          Pas encore de compte ?{' '}
          <Link href="/auth/signup" style={{ color: 'var(--amber)', textDecoration: 'none', fontWeight: 600 }}>
            Créer un compte gratuit →
          </Link>
        </p>
      </div>

      {/* Trust badges */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 20 }}>
        {['🔒 SSL sécurisé', '🌍 Données en Afrique', '⚡ Accès instantané'].map(t => (
          <span key={t} style={{
            background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
            padding: '5px 12px', borderRadius: 100,
            fontSize: '0.7rem', color: 'var(--muted2)',
          }}>{t}</span>
        ))}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
