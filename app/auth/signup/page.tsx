'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, User, Store, ArrowRight, ArrowLeft, CheckCircle, Loader2 } from 'lucide-react'

const platforms = ['Shopify', 'WooCommerce', 'YouCan', 'Autre / Manuel']
const countryCodes = ['+229 🇧🇯', '+225 🇨🇮', '+228 🇹🇬', '+221 🇸🇳', '+237 🇨🇲', '+212 🇲🇦', '+33 🇫🇷']

type FormData = {
  firstName: string
  lastName: string
  email: string
  phone: string
  countryCode: string
  password: string
  confirmPassword: string
  platform: string
  shopUrl: string
  plan: string
  terms: boolean
}

const STEPS = ['Compte', 'Boutique', 'Plan']

export default function SignupPage() {
  const [step, setStep] = useState(0)
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '', phone: '', countryCode: '+229 🇧🇯',
    password: '', confirmPassword: '', platform: '', shopUrl: '', plan: 'starter', terms: false,
  })

  const set = (k: keyof FormData, v: string | boolean) =>
    setForm(f => ({ ...f, [k]: v }))

  const validateStep = () => {
    const e: Partial<FormData> = {}
    if (step === 0) {
      if (!form.firstName.trim()) e.firstName = 'Prénom requis'
      if (!form.lastName.trim()) e.lastName = 'Nom requis'
      if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email valide requis'
      if (!form.password || form.password.length < 8) e.password = 'Minimum 8 caractères'
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Les mots de passe ne correspondent pas'
    }
    if (step === 1) {
      if (!form.platform) e.platform = 'Choisir une plateforme'
    }
    if (step === 2) {
      if (!form.terms) e.terms = 'Tu dois accepter les conditions'
    }
    return e
  }

  const next = () => {
    const e = validateStep()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    if (step < 2) setStep(s => s + 1)
    else handleSubmit()
  }

  const handleSubmit = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 2200))
    setLoading(false)
    setDone(true)
  }

  const passwordStrength = () => {
    const p = form.password
    if (!p) return 0
    let score = 0
    if (p.length >= 8) score++
    if (/[A-Z]/.test(p)) score++
    if (/[0-9]/.test(p)) score++
    if (/[^A-Za-z0-9]/.test(p)) score++
    return score
  }

  const strength = passwordStrength()
  const strengthLabel = ['', 'Faible', 'Moyen', 'Bon', 'Excellent'][strength]
  const strengthColor = ['', '#ef4444', '#f59e0b', '#f79d32', '#22c55e'][strength]

  if (done) return (
    <div style={{
      width: '100%', maxWidth: 440, textAlign: 'center',
      animation: 'fadeUp 0.5s ease both', position: 'relative', zIndex: 1,
    }}>
      <div style={{
        background: 'var(--card)', border: '1px solid rgba(34,197,94,0.3)',
        borderRadius: 22, padding: '48px 36px',
        boxShadow: '0 40px 100px rgba(0,0,0,0.4)',
      }}>
        <div style={{
          width: 70, height: 70, borderRadius: '50%',
          background: 'var(--green-dim)', border: '2px solid var(--green)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px', fontSize: '2rem',
          animation: 'fadeIn 0.4s ease',
        }}>✅</div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.6rem', marginBottom: 12 }}>
          Bienvenue sur MalakiTrack !
        </h2>
        <p style={{ color: 'var(--muted)', lineHeight: 1.7, marginBottom: 28, fontSize: '0.9rem' }}>
          Ton compte a été créé avec succès. Connecte ta boutique <strong style={{ color: 'var(--amber)' }}>{form.platform || 'Shopify'}</strong> et vois ton premier rapport de profit en moins de 2 minutes.
        </p>
        <a href="/auth/login" className="btn-amber" style={{ padding: '13px 28px', fontSize: '0.9rem', display: 'inline-flex' }}>
          Accéder au tableau de bord →
        </a>
        <p style={{ marginTop: 18, fontSize: '0.78rem', color: 'var(--muted2)' }}>
          Un email de confirmation a été envoyé à <strong style={{ color: 'var(--text)' }}>{form.email}</strong>
        </p>
      </div>
    </div>
  )

  return (
    <div style={{
      width: '100%', maxWidth: 480,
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
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.5rem', marginBottom: 6 }}>
            Créer ton compte gratuit
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
            Commence à piloter ton profit dès aujourd'hui
          </p>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 32 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'unset' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: '50%',
                  background: i < step ? 'var(--green)' : i === step ? 'linear-gradient(135deg, #f79d32, #f97316)' : 'var(--bg3)',
                  border: `2px solid ${i < step ? 'var(--green)' : i === step ? 'transparent' : 'var(--border2)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.72rem', fontWeight: 800, color: i <= step ? '#0c0a07' : 'var(--muted2)',
                  fontFamily: 'Syne, sans-serif', flexShrink: 0,
                  transition: 'all 0.3s',
                }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: '0.65rem', color: i === step ? 'var(--amber)' : 'var(--muted2)', fontWeight: 600, whiteSpace: 'nowrap' }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{
                  flex: 1, height: 1, margin: '0 8px', marginBottom: 16,
                  background: i < step ? 'var(--green)' : 'var(--border)',
                  transition: 'background 0.3s',
                }} />
              )}
            </div>
          ))}
        </div>

        {/* ── STEP 0: Compte ── */}
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { key: 'firstName', label: 'Prénom', placeholder: 'Kofi' },
                { key: 'lastName', label: 'Nom', placeholder: 'Mensah' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 7 }}>{f.label}</label>
                  <div style={{ position: 'relative' }}>
                    <User size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted2)' }} />
                    <input
                      type="text" placeholder={f.placeholder}
                      value={form[f.key as keyof FormData] as string}
                      onChange={e => set(f.key as keyof FormData, e.target.value)}
                      className="input-field"
                      style={{ paddingLeft: 36, fontSize: '0.85rem', borderColor: errors[f.key as keyof FormData] ? 'var(--red)' : undefined }}
                    />
                  </div>
                  {errors[f.key as keyof FormData] && <p style={{ color: 'var(--red)', fontSize: '0.7rem', marginTop: 4 }}>{errors[f.key as keyof FormData]}</p>}
                </div>
              ))}
            </div>

            {/* Email */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 7 }}>Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted2)' }} />
                <input type="email" placeholder="toi@example.com"
                  value={form.email} onChange={e => set('email', e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: 36, borderColor: errors.email ? 'var(--red)' : undefined }}
                />
              </div>
              {errors.email && <p style={{ color: 'var(--red)', fontSize: '0.7rem', marginTop: 4 }}>{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 7 }}>Téléphone (WhatsApp)</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <select
                  value={form.countryCode}
                  onChange={e => set('countryCode', e.target.value)}
                  style={{
                    background: 'var(--card)', border: '1px solid var(--border2)',
                    borderRadius: 10, padding: '12px 10px', color: 'var(--text)',
                    fontSize: '0.8rem', cursor: 'pointer', flexShrink: 0,
                    fontFamily: 'DM Sans, sans-serif', outline: 'none',
                  }}
                >
                  {countryCodes.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <input type="tel" placeholder="97 00 00 00"
                  value={form.phone} onChange={e => set('phone', e.target.value)}
                  className="input-field" style={{ flex: 1 }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 7 }}>Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <Lock size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted2)' }} />
                <input type={showPass ? 'text' : 'password'} placeholder="Minimum 8 caractères"
                  value={form.password} onChange={e => set('password', e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: 36, paddingRight: 44, borderColor: errors.password ? 'var(--red)' : undefined }}
                />
                <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted2)', padding: 0 }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {form.password && (
                <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{ flex: 1, height: 3, borderRadius: 3, background: i <= strength ? strengthColor : 'var(--border2)', transition: 'background 0.3s' }} />
                  ))}
                  <span style={{ fontSize: '0.68rem', color: strengthColor, marginLeft: 4, fontWeight: 600 }}>{strengthLabel}</span>
                </div>
              )}
              {errors.password && <p style={{ color: 'var(--red)', fontSize: '0.7rem', marginTop: 4 }}>{errors.password}</p>}
            </div>

            {/* Confirm */}
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 7 }}>Confirmer le mot de passe</label>
              <div style={{ position: 'relative' }}>
                <Lock size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted2)' }} />
                <input type={showConfirm ? 'text' : 'password'} placeholder="Répète ton mot de passe"
                  value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: 36, paddingRight: 44, borderColor: errors.confirmPassword ? 'var(--red)' : undefined }}
                />
                <button onClick={() => setShowConfirm(!showConfirm)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted2)', padding: 0 }}>
                  {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.confirmPassword && <p style={{ color: 'var(--red)', fontSize: '0.7rem', marginTop: 4 }}>{errors.confirmPassword}</p>}
            </div>
          </div>
        )}

        {/* ── STEP 1: Boutique ── */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 14 }}>
                Quelle plateforme utilises-tu ?
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {platforms.map(p => (
                  <button key={p} onClick={() => set('platform', p)} style={{
                    padding: '14px 16px',
                    background: form.platform === p ? 'var(--amber-dim)' : 'var(--bg3)',
                    border: `1px solid ${form.platform === p ? 'rgba(247,157,50,0.4)' : 'var(--border2)'}`,
                    borderRadius: 12, cursor: 'pointer',
                    color: form.platform === p ? 'var(--amber)' : 'var(--text)',
                    fontSize: '0.85rem', fontWeight: form.platform === p ? 700 : 400,
                    fontFamily: 'Syne, sans-serif', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    {form.platform === p && <CheckCircle size={14} />}
                    {p}
                  </button>
                ))}
              </div>
              {errors.platform && <p style={{ color: 'var(--red)', fontSize: '0.7rem', marginTop: 8 }}>{errors.platform}</p>}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted)', marginBottom: 7 }}>
                URL de ta boutique <span style={{ color: 'var(--muted2)' }}>(optionnel)</span>
              </label>
              <div style={{ position: 'relative' }}>
                <Store size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted2)' }} />
                <input type="url" placeholder="https://maboutique.myshopify.com"
                  value={form.shopUrl} onChange={e => set('shopUrl', e.target.value)}
                  className="input-field" style={{ paddingLeft: 36 }}
                />
              </div>
              <p style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginTop: 6 }}>
                Tu pourras connecter ta boutique après la création du compte
              </p>
            </div>

            <div style={{
              background: 'var(--bg3)', border: '1px solid rgba(247,157,50,0.12)',
              borderRadius: 12, padding: '16px',
              display: 'flex', gap: 12, alignItems: 'flex-start',
            }}>
              <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>⚡</span>
              <div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem', marginBottom: 4 }}>
                  Connexion en 30 secondes
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)', lineHeight: 1.6 }}>
                  Une fois ton compte créé, un guide te guidera étape par étape pour connecter ta boutique et voir ton premier rapport de profit.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 2: Plan ── */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)' }}>
              Choisis ton plan de départ
            </label>
            {[
              { id: 'starter', name: 'Starter', price: '5 000 FCFA/mois', desc: '1 boutique · 500 commandes', badge: '' },
              { id: 'pro', name: 'Pro', price: '15 000 FCFA/mois', desc: '3 boutiques · 2 000 commandes', badge: 'Populaire' },
              { id: 'free', name: 'Gratuit', price: '0 FCFA', desc: 'Découverte · limité', badge: '' },
            ].map(p => (
              <button key={p.id} onClick={() => set('plan', p.id)} style={{
                padding: '14px 16px',
                background: form.plan === p.id ? 'var(--amber-dim)' : 'var(--bg3)',
                border: `1px solid ${form.plan === p.id ? 'rgba(247,157,50,0.4)' : 'var(--border2)'}`,
                borderRadius: 12, cursor: 'pointer', textAlign: 'left',
                transition: 'all 0.2s', width: '100%',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 20, height: 20, borderRadius: '50%',
                    border: `2px solid ${form.plan === p.id ? 'var(--amber)' : 'var(--border2)'}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {form.plan === p.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--amber)' }} />}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.85rem', color: form.plan === p.id ? 'var(--amber)' : 'var(--text)', display: 'flex', alignItems: 'center', gap: 8 }}>
                      {p.name}
                      {p.badge && <span style={{ background: 'var(--amber)', color: '#0c0a07', fontSize: '0.6rem', fontWeight: 800, padding: '1px 7px', borderRadius: 4 }}>{p.badge}</span>}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--muted2)', marginTop: 2 }}>{p.desc}</div>
                  </div>
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '0.82rem', color: form.plan === p.id ? 'var(--amber)' : 'var(--muted)' }}>{p.price}</div>
              </button>
            ))}

            {/* Terms */}
            <div style={{ marginTop: 4 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <input type="checkbox" id="terms" checked={form.terms}
                  onChange={e => set('terms', e.target.checked)}
                  style={{ width: 16, height: 16, marginTop: 2, accentColor: '#f79d32', cursor: 'pointer', flexShrink: 0 }}
                />
                <label htmlFor="terms" style={{ fontSize: '0.8rem', color: 'var(--muted)', cursor: 'pointer', lineHeight: 1.55 }}>
                  J'accepte les{' '}
                  <a href="#" style={{ color: 'var(--amber)', textDecoration: 'none' }}>conditions d'utilisation</a>
                  {' '}et la{' '}
                  <a href="#" style={{ color: 'var(--amber)', textDecoration: 'none' }}>politique de confidentialité</a>
                  {' '}de MalakiTrack
                </label>
              </div>
              {errors.terms && <p style={{ color: 'var(--red)', fontSize: '0.7rem', marginTop: 6 }}>{errors.terms as unknown as string}</p>}
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div style={{ display: 'flex', gap: 10, marginTop: 28 }}>
          {step > 0 && (
            <button onClick={() => setStep(s => s - 1)} className="btn-outline-light" style={{ padding: '12px 20px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <ArrowLeft size={15} /> Retour
            </button>
          )}
          <button onClick={next} disabled={loading} className="btn-amber" style={{
            flex: 1, padding: '13px 20px', fontSize: '0.9rem',
            opacity: loading ? 0.8 : 1, cursor: loading ? 'not-allowed' : 'pointer',
          }}>
            {loading
              ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Création en cours...</>
              : step < 2
              ? <><ArrowRight size={15} /> Continuer</>
              : <><CheckCircle size={15} /> Créer mon compte</>
            }
          </button>
        </div>

        {/* Login link */}
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.85rem', color: 'var(--muted)' }}>
          Déjà un compte ?{' '}
          <Link href="/auth/login" style={{ color: 'var(--amber)', textDecoration: 'none', fontWeight: 600 }}>
            Se connecter →
          </Link>
        </p>
      </div>

      {/* Trust */}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 20 }}>
        {['🔒 SSL sécurisé', '💳 1 000 FCFA offerts', '⚡ Accès instantané'].map(t => (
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
