import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function LoginPage({ onLogin }) {
  const { login, error, setError } = useAuth()
  const [id, setId]         = useState('')
  const [pass, setPass]     = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      const ok = login(id, pass)
      if (ok) onLogin?.()
      setLoading(false)
    }, 600)
  }

  const fillDemo = (type) => {
    setError('')
    if (type === 'user') { setId('TR-030316'); setPass('hrms@123') }
    else                  { setId('ADMIN-001'); setPass('hrms@123') }
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--color-background-tertiary)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: '#0f0a2e',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px', fontSize: 18, fontWeight: 700, color: '#fff',
          }}>NH</div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 4 }}>
            NextGen HRMS
          </h1>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
            Government of Tripura — Training Module
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'var(--color-background-primary)',
          border: '0.5px solid var(--color-border-tertiary)',
          borderRadius: 16, padding: 28,
        }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: 'var(--color-text-primary)' }}>
            Sign in to your account
          </h2>
          <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginBottom: 20 }}>
            Use your Employee ID or Admin ID to continue.
          </p>

          {/* Demo quick fill */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            <button onClick={() => fillDemo('user')} style={{
              flex: 1, background: 'rgba(5,150,105,.07)', color: '#059669',
              border: '0.5px solid rgba(5,150,105,.25)', borderRadius: 8,
              padding: '7px 0', fontSize: 11, fontWeight: 600, cursor: 'pointer',
            }}>
              Try as Employee
            </button>
            <button onClick={() => fillDemo('admin')} style={{
              flex: 1, background: 'rgba(124,58,237,.07)', color: '#7c3aed',
              border: '0.5px solid rgba(124,58,237,.25)', borderRadius: 8,
              padding: '7px 0', fontSize: 11, fontWeight: 600, cursor: 'pointer',
            }}>
              Try as Admin
            </button>
          </div>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div style={{ flex: 1, height: '0.5px', background: 'var(--color-border-tertiary)' }} />
            <span style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>or enter manually</span>
            <div style={{ flex: 1, height: '0.5px', background: 'var(--color-border-tertiary)' }} />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(225,29,72,.07)', border: '0.5px solid rgba(225,29,72,.25)',
              borderRadius: 8, padding: '9px 12px', color: '#e11d48',
              fontSize: 12, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 7,
            }}>
              ⚠ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Employee ID */}
            <div style={{ marginBottom: 14 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '.06em' }}>
                Employee ID / Admin ID
              </label>
              <input
                value={id} onChange={e => { setId(e.target.value); setError('') }}
                placeholder="e.g. TR-030316 or ADMIN-001"
                style={{ width: '100%', padding: '10px 12px', borderRadius: 9, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', fontSize: 13, outline: 'none', color: 'var(--color-text-primary)' }}
                autoFocus
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 5, textTransform: 'uppercase', letterSpacing: '.06em' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={pass} onChange={e => { setPass(e.target.value); setError('') }}
                  placeholder="Enter your password"
                  style={{ width: '100%', padding: '10px 40px 10px 12px', borderRadius: 9, border: '0.5px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', fontSize: 13, outline: 'none', color: 'var(--color-text-primary)' }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: 'var(--color-text-secondary)' }}>
                  {showPass ? '🙈' : '👁'}
                </button>
              </div>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginTop: 5 }}>
                Demo password: <code style={{ background: 'var(--color-background-secondary)', padding: '1px 5px', borderRadius: 4, fontFamily: 'monospace' }}>hrms@123</code>
              </div>
            </div>

            <button type="submit" disabled={loading} style={{
              width: '100%', background: '#0f0a2e', color: '#fff',
              border: 'none', borderRadius: 9, padding: '11px', fontSize: 14,
              fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? .7 : 1, display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 8,
            }}>
              {loading ? '⏳ Signing in...' : '🔐 Sign In'}
            </button>
          </form>
        </div>

        {/* Role info */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14 }}>
          <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#059669', marginBottom: 4 }}>👤 Employee (User)</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Upload and view your own training certificates
            </div>
            <div style={{ fontSize: 10, color: 'var(--color-text-secondary)', marginTop: 6, fontFamily: 'monospace', background: 'var(--color-background-secondary)', padding: '3px 6px', borderRadius: 4 }}>
              ID: TR-XXXXXX
            </div>
          </div>
          <div style={{ background: 'var(--color-background-primary)', border: '0.5px solid var(--color-border-tertiary)', borderRadius: 10, padding: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#7c3aed', marginBottom: 4 }}>🛡 Admin (Officer)</div>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              View and manage all employees' training records
            </div>
            <div style={{ fontSize: 10, color: 'var(--color-text-secondary)', marginTop: 6, fontFamily: 'monospace', background: 'var(--color-background-secondary)', padding: '3px 6px', borderRadius: 4 }}>
              ID: ADMIN-XXX
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
