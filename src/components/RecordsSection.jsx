import { useState } from 'react'
import { trainingAPI } from '../api/trainingAPI'

const fmtDate = (d) => {
  if (!d) return '—'
  const [y, m, day] = String(d).split('-')
  return `${day}-${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m-1]}-${y}`
}
const sc  = (s) => s==='Completed'?'sc':s==='In Progress'?'sp':'sn'
const bc  = (s) => s==='Completed'?'sbd-c':s==='In Progress'?'sbd-p':'sbd-n'
const ini = (n) => (n||'').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()

async function doDownload(id, fname) {
  try {
    const res = await trainingAPI.downloadCertificate(id)
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const a = document.createElement('a')
    a.href = url; a.download = fname || `certificate-${id}`; a.click()
    window.URL.revokeObjectURL(url)
  } catch { alert('Could not download certificate.') }
}

function Card({ r, i }) {
  return (
    <div className={`rc ${sc(r.status)}`}>
      <div className="rc-body">
        <div className="rc-top">
          <div className="rc-num">{String(i+1).padStart(2,'0')}</div>
          <span className={`sbd ${bc(r.status)}`}>{r.status?.toUpperCase()}</span>
        </div>
        <div className="rc-mod">{r.trainingModule}</div>
        <div className="rc-emp">
          <div className="rc-av">{ini(r.employeeName)}</div>
          <div className="rc-en">{r.employeeName}</div>
        </div>
        <div className="rc-meta">ID: {r.employeeId} · {r.department}</div>
        <div className="rc-div" />
        <div className="rc-ir">
          <div className="rc-i"><span className="rc-ic">📅</span>
            <div><div className="rc-il">Issued</div><div className="rc-iv">{fmtDate(r.issueDate)}</div></div>
          </div>
          <div className="rc-i"><span className="rc-ic">📎</span>
            <div><div className="rc-il">Attachment</div><div className="rc-iv" title={r.certificateFile}>{r.certificateFile||'—'}</div></div>
          </div>
        </div>
        <div className="rc-cert">
          <span style={{fontSize:15}}>🏅</span>
          <div><div className="rc-cl">Certificate No</div><div className="rc-cv">{r.certificateNumber||'Pending'}</div></div>
        </div>
        {r.remarks && <div className="rc-rmk">"{r.remarks}"</div>}
      </div>
      <div className="rc-ft">
        {r.certificateFile && r.id && (
          <button onClick={() => doDownload(r.id, r.certificateFile)}
            style={{width:'100%',background:'rgba(5,150,105,.08)',color:'var(--emerald)',border:'1.5px solid rgba(5,150,105,.2)',borderRadius:10,padding:9,fontSize:12,fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
            ⬇ Download Certificate
          </button>
        )}
      </div>
    </div>
  )
}

export default function RecordsSection({ records }) {
  const [view, setView]       = useState('grid')
  const [search, setSearch]   = useState('')
  const [filter, setFilter]   = useState('')
  const [empId, setEmpId]     = useState('')
  const [apiRecs, setApiRecs] = useState([])
  const [searched, setSearched] = useState(false)
  const [busy, setBusy]       = useState(false)

  const searchDB = async () => {
    if (!empId.trim()) return
    setBusy(true)
    try {
      const res = await trainingAPI.getByEmployeeId(empId.trim())
      setApiRecs(res.data); setSearched(true)
    } catch { setApiRecs([]); setSearched(true) }
    finally { setBusy(false) }
  }

  const all = searched ? apiRecs : records
  const filtered = all.filter(r => {
    const q = search.toLowerCase()
    const m = !q || r.employeeName?.toLowerCase().includes(q)
      || r.employeeId?.toLowerCase().includes(q)
      || r.trainingModule?.toLowerCase().includes(q)
    return m && (!filter || r.status === filter)
  })

  return (
    <div id="records">
      <div className="sec-hd">
        <div>
          <div className="sec-title">My Training Records</div>
          <p className="sec-sub">Search by your Employee ID to view your training records from the database.</p>
        </div>
        <div className="view-tog">
          <button className={`vbtn ${view==='grid'?'on':''}`} onClick={()=>setView('grid')}>⊞ Grid</button>
          <button className={`vbtn ${view==='table'?'on':''}`} onClick={()=>setView('table')}>⊟ Table</button>
        </div>
      </div>

      {/* Search by Employee ID */}
      <div style={{background:'var(--white)',border:'1.5px solid var(--border)',borderRadius:14,padding:'14px 18px',marginBottom:16,display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
        <span style={{fontSize:13,fontWeight:700,color:'var(--g700)',whiteSpace:'nowrap'}}>🔎 Employee ID:</span>
        <input value={empId} onChange={e=>setEmpId(e.target.value)}
          onKeyDown={e=>e.key==='Enter'&&searchDB()}
          placeholder="Enter your Employee ID e.g. TR-030316"
          style={{flex:1,background:'var(--g50)',border:'1.5px solid var(--border)',borderRadius:9,padding:'9px 14px',fontSize:13,outline:'none',fontFamily:'inherit',fontWeight:500,minWidth:200}} />
        <button onClick={searchDB} disabled={busy}
          style={{background:'linear-gradient(135deg,var(--violet),var(--d3))',color:'#fff',border:'none',borderRadius:9,padding:'9px 20px',fontSize:13,fontWeight:700,cursor:'pointer',opacity:busy?.6:1}}>
          {busy?'Searching...':'Search'}
        </button>
        {searched && (
          <button onClick={()=>{setSearched(false);setApiRecs([]);setEmpId('')}}
            style={{background:'transparent',border:'1.5px solid var(--border)',borderRadius:9,padding:'9px 14px',fontSize:13,color:'var(--g500)',cursor:'pointer',fontWeight:600}}>
            Clear
          </button>
        )}
      </div>

      <div className="rec-bar">
        <div className="srch">
          <span className="srch-ic">🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Filter by name, ID or module..." />
        </div>
        <select className="flt" value={filter} onChange={e=>setFilter(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      {searched && <div style={{fontSize:12,color:'var(--g500)',marginBottom:12,paddingLeft:4}}>
        Found <strong>{apiRecs.length}</strong> record(s) for <strong>{empId}</strong>
      </div>}

      {busy ? <div className="spinner-wrap"><div className="spinner" /></div>
      : filtered.length === 0
      ? <div className="empty"><div className="empty-ic">📋</div>
          <p>{searched?`No records for "${empId}".`:'Submit a record above or search by Employee ID.'}</p>
        </div>
      : view==='grid'
      ? <div className="rg">{filtered.map((r,i)=><Card key={r.id||i} r={r} i={i}/>)}</div>
      : <table className="rt">
          <thead><tr><th>#</th><th>Employee</th><th>Module</th><th>Status</th><th>Issue Date</th><th>Cert No</th><th>Instructor</th><th></th></tr></thead>
          <tbody>{filtered.map((r,i)=>(
            <tr key={r.id||i}>
              <td style={{color:'var(--g300)',fontWeight:700,fontStyle:'italic'}}>{String(i+1).padStart(2,'0')}</td>
              <td><div className="td-name">{r.employeeName}</div><div style={{fontSize:11,color:'var(--g400)',fontFamily:"'JetBrains Mono',monospace"}}>{r.employeeId} · {r.department}</div></td>
              <td style={{fontWeight:600}}>{r.trainingModule}</td>
              <td><span className={`sbd ${bc(r.status)}`}>{r.status?.toUpperCase()}</span></td>
              <td style={{fontFamily:"'JetBrains Mono',monospace",fontSize:12}}>{fmtDate(r.issueDate)}</td>
              <td style={{fontSize:12,color:'var(--g500)'}}>{r.certificateNumber||'Pending'}</td>
              <td style={{fontSize:12,color:'var(--g500)'}}>{r.instructor}</td>
              <td>{r.certificateFile&&r.id&&<button onClick={()=>doDownload(r.id,r.certificateFile)}
                style={{background:'rgba(5,150,105,.08)',color:'var(--emerald)',border:'1px solid rgba(5,150,105,.2)',borderRadius:7,padding:'6px 12px',fontSize:11,fontWeight:700,cursor:'pointer'}}>⬇</button>}</td>
            </tr>
          ))}</tbody>
        </table>
      }
    </div>
  )
}
