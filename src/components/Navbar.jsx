import { useAuth } from '../context/AuthContext'

export default function Navbar({ activePage, setActivePage }) {
  const { user, logout, isUser, isAdmin } = useAuth()

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className="nav">
      <div className="nav-inner">
        {/* Logo */}
        <div className="logo">
          <div className="logo-mark">NH</div>
          <div className="logo-text">
            <h1>NextGen HRMS</h1>
            <p>Government of Tripura</p>
            <small>Integrated Human Resource Management System</small>
          </div>
        </div>

        <div className="nav-divider" />

        {/* Badges */}
        <div className="nav-chips">
          <div className="chip">
            <span className="chip-icon">🛡️</span>
            <div><b>Secure Portal</b><span>National Informatics Centre</span></div>
          </div>
          <div className="chip">
            <span className="chip-icon">📚</span>
            <div><b>Training Module</b><span>v2.1 Live</span></div>
          </div>
        </div>

        <div className="nav-right">
          {/* Nav links — shown based on role */}
          <div className="nav-links">
            {isUser && (
              <>
                <button className={`nav-link-btn ${activePage === 'employee' ? 'active' : ''}`}
                  onClick={() => setActivePage('employee')}>
                  📋 My Records
                </button>
                <button className="nav-link-btn"
                  onClick={() => scrollTo('faq')}>FAQs</button>
              </>
            )}

            {isAdmin && (
              <>
                <button className={`nav-link-btn ${activePage === 'officer' ? 'active' : ''}`}
                  onClick={() => setActivePage('officer')}>
                  🛡 Dashboard
                </button>
                <button className="nav-link-btn"
                  onClick={() => scrollTo('faq')}>FAQs</button>
              </>
            )}
          </div>

          {/* Logged-in user info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 9,
              background: 'var(--g50)', border: '1px solid var(--border)',
              borderRadius: 10, padding: '6px 12px',
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                background: isAdmin ? 'rgba(124,58,237,.15)' : 'rgba(5,150,105,.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700,
                color: isAdmin ? 'var(--violet)' : 'var(--emerald)',
              }}>
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>
                  {user?.name}
                </div>
                <div style={{ fontSize: 10, color: 'var(--g400)', fontFamily: "'JetBrains Mono',monospace" }}>
                  {user?.id} · <span style={{ color: isAdmin ? 'var(--violet)' : 'var(--emerald)', fontWeight: 700 }}>
                    {isAdmin ? 'ADMIN' : 'USER'}
                  </span>
                </div>
              </div>
            </div>

            {/* Logout */}
            <button onClick={logout} style={{
              background: 'transparent', color: 'var(--g500)',
              border: '1.5px solid var(--border)', borderRadius: 9,
              padding: '7px 14px', fontSize: 13, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
              transition: 'all .15s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='#e11d48'; e.currentTarget.style.color='#e11d48' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--g500)' }}>
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
