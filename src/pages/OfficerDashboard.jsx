import { useState, useEffect } from 'react'
import { trainingAPI } from '../api/trainingAPI'

const fmtDate = (d) => {
  if (!d) return '—'
  const [y, m, day] = String(d).split('-')
  return `${day}-${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m-1]}-${y}`
}
const bc = (s) => s==='Completed'?'sbd-c':s==='In Progress'?'sbd-p':'sbd-n'
const ini = (n) => (n||'').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()

async function doDownload(id, fname) {
  try {
    const res = await trainingAPI.downloadCertificate(id)
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const a = document.createElement('a')
    a.href = url; a.download = fname || `cert-${id}`; a.click()
    window.URL.revokeObjectURL(url)
  } catch { alert('Could not download.') }
}

// ── Stat Card ────────────────────────────────────────────────
function StatCard({ label, value, color, icon }) {
  return (
    <div style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 14, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--g500)', textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 28, fontWeight: 900, color, fontFamily: 'Plus Jakarta Sans', letterSpacing: '-.03em' }}>{value}</div>
      </div>
    </div>
  )
}

// ── Employee Profile Modal ────────────────────────────────────
function ProfileModal({ employee, records, onClose }) {
  const empRecs = records.filter(r => r.employeeId === employee.employeeId)
  const done = empRecs.filter(r => r.status === 'Completed').length

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,10,46,.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: 20 }}>
      <div style={{ background: 'var(--white)', borderRadius: 20, width: '100%', maxWidth: 720, maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 60px rgba(0,0,0,.25)' }}>

        {/* Modal Header */}
        <div style={{ background: 'var(--d1)', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,var(--violet),var(--d3))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 900, color: '#fff', flexShrink: 0 }}>
            {ini(employee.employeeName)}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: '-.02em' }}>{employee.employeeName}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', fontFamily: "'JetBrains Mono',monospace", marginTop: 2 }}>
              {employee.employeeId} · {employee.department}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,.4)', marginBottom: 2 }}>COMPLETION</div>
            <div style={{ fontSize: 20, fontWeight: 900, color: 'var(--emeraldL)' }}>{empRecs.length ? Math.round((done/empRecs.length)*100) : 0}%</div>
          </div>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,255,255,.1)', border: 'none', color: '#fff', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', marginLeft: 8 }}>✕</button>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, padding: '16px 24px', background: 'var(--g50)', borderBottom: '1px solid var(--border)' }}>
          {[
            ['Total Trainings', empRecs.length, '#7c3aed'],
            ['Completed', done, '#059669'],
            ['In Progress / Pending', empRecs.length - done, '#d97706'],
          ].map(([l,v,c]) => (
            <div key={l} style={{ textAlign: 'center', padding: '10px 0' }}>
              <div style={{ fontSize: 24, fontWeight: 900, color: c }}>{v}</div>
              <div style={{ fontSize: 11, color: 'var(--g500)', fontWeight: 600 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Records list */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {empRecs.length === 0
            ? <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--g400)' }}>No training records found for this employee.</div>
            : empRecs.map((r, i) => (
              <div key={r.id||i} style={{ background: 'var(--g50)', border: '1.5px solid var(--border)', borderRadius: 12, padding: '14px 16px', marginBottom: 10, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: r.status==='Completed'?'rgba(5,150,105,.12)':r.status==='In Progress'?'rgba(245,158,11,.12)':'var(--g100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>
                  {r.status==='Completed'?'✅':r.status==='In Progress'?'🔄':'⏳'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--d1)' }}>{r.trainingModule}</span>
                    <span className={`sbd ${bc(r.status)}`}>{r.status?.toUpperCase()}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 16px', fontSize: 12, color: 'var(--g500)' }}>
                    <span>📅 Issued: {fmtDate(r.issueDate)}</span>
                    <span>👨‍🏫 {r.instructor}</span>
                    <span>🏅 {r.certificateNumber || 'Pending'}</span>
                    <span>📚 {r.trainingType}</span>
                  </div>
                  {r.remarks && <div style={{ fontSize: 12, color: 'var(--g500)', fontStyle: 'italic', marginTop: 6, padding: '6px 10px', background: 'var(--white)', borderRadius: 6, borderLeft: '3px solid var(--g200)' }}>"{r.remarks}"</div>}
                </div>
                {r.certificateFile && r.id && (
                  <button onClick={() => doDownload(r.id, r.certificateFile)}
                    style={{ background: 'rgba(5,150,105,.08)', color: 'var(--emerald)', border: '1px solid rgba(5,150,105,.2)', borderRadius: 8, padding: '7px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}>
                    ⬇ Download
                  </button>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

// ── Main Reporting Officer Dashboard ─────────────────────────
export default function OfficerDashboard() {
  const [records, setRecords]     = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [search, setSearch]       = useState('')
  const [deptFilter, setDeptFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected]   = useState(null)
  const [view, setView]           = useState('employees')

  // Load all records + all employees on mount
  useEffect(() => {
    Promise.all([trainingAPI.getAll(), trainingAPI.getAllEmployees()])
      .then(([rRes, eRes]) => {
        setRecords(rRes.data)
        setEmployees(eRes.data)
      })
      .catch(err => {
        console.error(err)
        setError('Could not connect to the backend. Make sure Spring Boot is running on port 8080.')
      })
      .finally(() => setLoading(false))
  }, [])

  const depts = [...new Set(employees.map(e => e.department).filter(Boolean))]

  // Stats
  const total     = records.length
  const completed = records.filter(r => r.status === 'Completed').length
  const inProg    = records.filter(r => r.status === 'In Progress').length
  const pending   = records.filter(r => r.status === 'Pending').length

  // Filtered employees
  const filteredEmps = employees.filter(e => {
    const q = search.toLowerCase()
    const m = !q || e.employeeName.toLowerCase().includes(q) || e.employeeId.toLowerCase().includes(q)
    const d = !deptFilter || e.department === deptFilter
    return m && d
  })

  // Filtered records (records view)
  const filteredRecs = records.filter(r => {
    const q = search.toLowerCase()
    const m = !q || r.employeeName?.toLowerCase().includes(q)
      || r.employeeId?.toLowerCase().includes(q)
      || r.trainingModule?.toLowerCase().includes(q)
    const s = !statusFilter || r.status === statusFilter
    const d = !deptFilter || r.department === deptFilter
    return m && s && d
  })

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 400 }}><div className="spinner" /></div>

  return (
    <div style={{ padding: '0 0 60px' }}>

      {/* Hero banner */}
      <div style={{ background: 'linear-gradient(130deg,var(--d1),var(--d2),var(--d3))', padding: '40px 36px', marginBottom: 32, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.015) 1px,transparent 1px)', backgroundSize: '30px 30px' }} />
        <div style={{ maxWidth: 1320, margin: '0 auto', position: 'relative' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(167,139,250,.14)', border: '1px solid rgba(167,139,250,.3)', borderRadius: 999, padding: '4px 14px', fontSize: 11, fontWeight: 700, color: 'var(--violetL)', marginBottom: 16, letterSpacing: '.07em' }}>
            👮 REPORTING OFFICER DASHBOARD
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 900, color: '#fff', letterSpacing: '-.03em', marginBottom: 8 }}>Employee Training Overview</h1>
          <p style={{ color: 'rgba(255,255,255,.5)', fontSize: 14, maxWidth: 500 }}>
            Monitor all employee training records, verify completion status, and download certificates across departments.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 36px' }}>

        {error && (
          <div style={{ background: 'rgba(225,29,72,.08)', border: '1.5px solid rgba(225,29,72,.2)', borderRadius: 12, padding: '14px 18px', color: 'var(--red)', fontWeight: 600, marginBottom: 24, display: 'flex', gap: 10 }}>
            ⚠ {error}
          </div>
        )}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 28 }}>
          <StatCard label="Total Records"  value={total}     color="var(--violet)"  icon="📋" />
          <StatCard label="Completed"      value={completed} color="var(--emerald)" icon="✅" />
          <StatCard label="In Progress"    value={inProg}    color="#d97706"        icon="🔄" />
          <StatCard label="Pending"        value={pending}   color="var(--g400)"    icon="⏳" />
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ flex: 1, position: 'relative', minWidth: 200 }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--g300)', fontSize: 15 }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder={view === 'employees' ? 'Search by name or employee ID...' : 'Search records...'}
              style={{ width: '100%', background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 11, padding: '10px 14px 10px 40px', fontSize: 13, outline: 'none', fontFamily: 'inherit', fontWeight: 500 }} />
          </div>
          <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} className="flt">
            <option value="">All Departments</option>
            {depts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          {view === 'records' && (
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="flt">
              <option value="">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="In Progress">In Progress</option>
              <option value="Pending">Pending</option>
            </select>
          )}
          {/* View toggle */}
          <div className="view-tog">
            <button className={`vbtn ${view==='employees'?'on':''}`} onClick={() => setView('employees')}>👥 Employees</button>
            <button className={`vbtn ${view==='records'?'on':''}`}   onClick={() => setView('records')}>📋 All Records</button>
          </div>
        </div>

        {/* ── EMPLOYEES VIEW ── */}
        {view === 'employees' && (
          <>
            <p style={{ fontSize: 13, color: 'var(--g500)', marginBottom: 16 }}>
              Showing <strong>{filteredEmps.length}</strong> employee(s). Click any employee to view their full training profile.
            </p>
            {filteredEmps.length === 0
              ? <div className="empty"><div className="empty-ic">👥</div><p>No employees found.</p></div>
              : <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 14 }}>
                  {filteredEmps.map(emp => {
                    const empRecs = records.filter(r => r.employeeId === emp.employeeId)
                    const done    = empRecs.filter(r => r.status === 'Completed').length
                    const pct     = empRecs.length ? Math.round((done / empRecs.length) * 100) : 0
                    return (
                      <div key={emp.employeeId}
                        onClick={() => setSelected(emp)}
                        style={{ background: 'var(--white)', border: '1.5px solid var(--border)', borderRadius: 14, padding: 18, cursor: 'pointer', transition: 'transform .18s, box-shadow .18s' }}
                        onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 24px rgba(124,58,237,.1)' }}
                        onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                          <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,var(--violet),var(--d3))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#fff', flexShrink: 0 }}>
                            {ini(emp.employeeName)}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--d1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.employeeName}</div>
                            <div style={{ fontSize: 11, color: 'var(--g400)', fontFamily: "'JetBrains Mono',monospace" }}>{emp.employeeId}</div>
                          </div>
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--g500)', marginBottom: 10, padding: '5px 9px', background: 'var(--g50)', borderRadius: 7 }}>
                          🏢 {emp.department || 'No dept'}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--g500)', marginBottom: 6 }}>
                          <span>✅ {done}/{empRecs.length} completed</span>
                          <span style={{ fontWeight: 700, color: pct===100?'var(--emerald)':pct>50?'#d97706':'var(--g400)' }}>{pct}%</span>
                        </div>
                        <div style={{ height: 5, background: 'var(--g100)', borderRadius: 3 }}>
                          <div style={{ height: '100%', borderRadius: 3, background: pct===100?'var(--emerald)':pct>50?'#f59e0b':'var(--violet)', width: `${pct}%`, transition: 'width .4s' }} />
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--violet)', fontWeight: 600, marginTop: 10, textAlign: 'right' }}>View Profile →</div>
                      </div>
                    )
                  })}
                </div>
            }
          </>
        )}

        {/* ── ALL RECORDS VIEW ── */}
        {view === 'records' && (
          <>
            <p style={{ fontSize: 13, color: 'var(--g500)', marginBottom: 16 }}>
              Showing <strong>{filteredRecs.length}</strong> training record(s).
            </p>
            {filteredRecs.length === 0
              ? <div className="empty"><div className="empty-ic">📋</div><p>No records found.</p></div>
              : <table className="rt">
                  <thead>
                    <tr>
                      <th>#</th><th>Employee</th><th>Module</th><th>Type</th>
                      <th>Status</th><th>Issue Date</th><th>Cert No</th><th>Instructor</th><th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecs.map((r, i) => (
                      <tr key={r.id||i}>
                        <td style={{ color: 'var(--g300)', fontWeight: 700, fontStyle: 'italic' }}>{String(i+1).padStart(2,'0')}</td>
                        <td>
                          <div className="td-name" style={{ cursor: 'pointer', color: 'var(--violet)' }}
                            onClick={() => setSelected(employees.find(e => e.employeeId === r.employeeId) || { employeeId: r.employeeId, employeeName: r.employeeName, department: r.department })}>
                            {r.employeeName}
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--g400)', fontFamily: "'JetBrains Mono',monospace" }}>{r.employeeId} · {r.department}</div>
                        </td>
                        <td style={{ fontWeight: 600 }}>{r.trainingModule}</td>
                        <td style={{ fontSize: 12, color: 'var(--g500)' }}>{r.trainingType}</td>
                        <td><span className={`sbd ${bc(r.status)}`}>{r.status?.toUpperCase()}</span></td>
                        <td style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12 }}>{fmtDate(r.issueDate)}</td>
                        <td style={{ fontSize: 12, color: 'var(--g500)' }}>{r.certificateNumber || 'Pending'}</td>
                        <td style={{ fontSize: 12, color: 'var(--g500)' }}>{r.instructor}</td>
                        <td>{r.certificateFile && r.id && (
                          <button onClick={() => doDownload(r.id, r.certificateFile)}
                            style={{ background: 'rgba(5,150,105,.08)', color: 'var(--emerald)', border: '1px solid rgba(5,150,105,.2)', borderRadius: 7, padding: '6px 12px', fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>
                            ⬇
                          </button>
                        )}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            }
          </>
        )}
      </div>

      {/* Employee Profile Modal */}
      {selected && (
        <ProfileModal employee={selected} records={records} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
