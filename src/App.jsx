import { useState, useCallback } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage       from './pages/LoginPage'
import Navbar          from './components/Navbar'
import Hero            from './components/Hero'
import TrainingForm    from './components/TrainingForm'
import JsonPreview     from './components/JsonPreview'
import RecordsSection  from './components/RecordsSection'
import FAQSection      from './components/FAQSection'
import Toast           from './components/Toast'
import OfficerDashboard from './pages/OfficerDashboard'

const EMPTY_JSON = {
  employeeName:'', employeeId:'', department:'', trainingModule:'',
  trainingType:'', status:'', issueDate:'', instructor:'',
  certificateNumber:'', certificateFile: null, remarks:'',
}

function AppContent() {
  const { user, isUser, isAdmin } = useAuth()
  const [activePage, setActivePage]   = useState(null)
  const [sessionRecs, setSessionRecs] = useState([])
  const [toast, setToast]             = useState({ msg:'', type:'success' })
  const [jsonData, setJsonData]       = useState(EMPTY_JSON)
  const [showTop, setShowTop]         = useState(false)

  const showToast  = (msg, type='success') => setToast({ msg, type })
  const clearToast = useCallback(() => setToast({ msg:'', type:'success' }), [])

  // Set default page after login based on role
  const handleLogin = () => {
    setActivePage(null) // reset — role-check below will set it
  }

  const handleRecordAdded = (rec) => {
    setSessionRecs(prev => [rec, ...prev])
    showToast('Training record submitted successfully!')
    setTimeout(() => document.getElementById('records')?.scrollIntoView({ behavior: 'smooth' }), 500)
  }

  // ── Not logged in — show Login ──────────────────────────────
  if (!user) {
    return <LoginPage onLogin={handleLogin} />
  }

  // ── Determine which page to show ───────────────────────────
  // Users can only see Employee Portal
  // Admins can only see Reporting Officer Dashboard
  const page = activePage || (isAdmin ? 'officer' : 'employee')

  return (
    <>
      <Navbar activePage={page} setActivePage={setActivePage} />

      {/* USER — Employee Portal */}
      {isUser && page === 'employee' && (
        <>
          <Hero setActivePage={setActivePage} />
          <div className="main">
            <div className="form-section" id="form-section">
              <TrainingForm onRecordAdded={handleRecordAdded} onFormChange={setJsonData} />
              <JsonPreview formData={jsonData} />
            </div>
            <RecordsSection records={sessionRecs} />
            <FAQSection />
          </div>
        </>
      )}

      {/* ADMIN — Reporting Officer Dashboard */}
      {isAdmin && <OfficerDashboard />}

      {/* Access denied — user trying to access admin page */}
      {isUser && page === 'officer' && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', flexDirection: 'column', gap: 12 }}>
          <div style={{ fontSize: 48 }}>🔒</div>
          <h2 style={{ fontFamily: 'Plus Jakarta Sans', fontWeight: 700, color: 'var(--d1)' }}>Access Denied</h2>
          <p style={{ color: 'var(--g500)', fontSize: 14 }}>You need Admin privileges to access this page.</p>
          <button className="btn-sub" onClick={() => setActivePage('employee')}>Go to My Portal</button>
        </div>
      )}

      <Toast message={toast.msg} type={toast.type} onClose={clearToast} />

      {showTop && (
        <button className="stb" onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}>↑</button>
      )}
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
