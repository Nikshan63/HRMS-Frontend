import { useState } from 'react'
import { trainingAPI } from '../api/trainingAPI'

const DEPTS = ['Finance Department','Health & Family Welfare','Agriculture & Farmers Welfare',
  'Public Works Department','Education Department','Home Department','Tourism Department',
  'IT & e-Governance','Revenue Department','Social Welfare & Social Education',
  'Power Department','Rural Development Department']

const MODULES = ['Cyber Security Awareness','Data Privacy Compliance','e-Procurement & GeM',
  'RTI Act Compliance','Service Rules & Conduct','Financial Management',
  'Leadership & Governance','Digital Literacy Programme']

const TYPES = ['Online','Offline / Classroom','Workshop','Seminar','On-the-Job']

const EMPTY = {
  employeeName:'',employeeId:'',department:'',trainingModule:'',
  trainingType:'',status:'',issueDate:'',certificateNumber:'',instructor:'',remarks:'',
}

export default function TrainingForm({ onRecordAdded, onFormChange }) {
  const [form, setForm]     = useState(EMPTY)
  const [file, setFile]     = useState(null)
  const [fileName, setFN]   = useState('')
  const [errors, setErrors] = useState({})
  const [busy, setBusy]     = useState(false)

  const update = (k, v) => {
    const u = { ...form, [k]: v }
    setForm(u)
    onFormChange?.({ ...u, certificateFile: file?.name || null })
  }

  const hi = (e) => update(e.target.name, e.target.value)
  const hf = (e) => {
    const f = e.target.files[0] || null
    setFile(f); setFN(f?.name || '')
    onFormChange?.({ ...form, certificateFile: f?.name || null })
  }

  const validate = () => {
    const e = {}
    if (!form.employeeName.trim())      e.employeeName      = 'Employee name is required.'
    if (!form.employeeId.trim())        e.employeeId        = 'Employee ID is required.'
    if (!form.department)               e.department        = 'Department is required.'
    if (!form.trainingModule)           e.trainingModule    = 'Training module is required.'
    if (!form.trainingType)             e.trainingType      = 'Training type is required.'
    if (!form.status)                   e.status            = 'Status is required.'
    if (!form.instructor.trim())        e.instructor        = 'Instructor name is required.'
    if (!form.certificateNumber.trim()) e.certificateNumber = 'Certificate number is required.'
    if (form.status === 'Completed') {
      if (!form.issueDate) e.issueDate       = 'Required for Completed status.'
      if (!file)           e.certificateFile = 'Certificate file required for Completed.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = async () => {
    if (!validate()) return
    setBusy(true)
    try {
      await trainingAPI.create(form, file)
      const rec = { id: Date.now(), ...form, certificateFile: file?.name || '' }
      onRecordAdded?.(rec)
      reset()
    } catch (err) {
      setErrors({ submit: err.response?.data || 'Submission failed. Try again.' })
    } finally { setBusy(false) }
  }

  const reset = () => {
    setForm(EMPTY); setFile(null); setFN(''); setErrors({})
    onFormChange?.(EMPTY)
  }

  const isC = form.status === 'Completed'

  return (
    <div className="form-card">
      <div className="card-head"><h2>New Training Record</h2></div>
      <p className="card-sub">Enter training completion and certification details. All fields must be updated accurately.</p>
      <div className="form-hr" />

      {errors.submit && (
        <div style={{ background: 'rgba(225,29,72,.08)', border: '1px solid rgba(225,29,72,.2)', borderRadius: 10, padding: '10px 14px', color: 'var(--red)', fontSize: 13, fontWeight: 600, marginBottom: 16 }}>
          ⚠ {errors.submit}
        </div>
      )}

      <div className="fg">
        <div>
          <label className="lbl">Employee Name <span className="req">*</span></label>
          <input name="employeeName" value={form.employeeName} onChange={hi}
            className={`fi ${errors.employeeName ? 'err-f' : ''}`} placeholder="e.g. Bikas Debbarma" />
          {errors.employeeName && <div className="err-txt">{errors.employeeName}</div>}
        </div>
        <div>
          <label className="lbl">Employee ID <span className="req">*</span></label>
          <input name="employeeId" value={form.employeeId} onChange={hi}
            className={`fi ${errors.employeeId ? 'err-f' : ''}`} placeholder="e.g. TR-030316" />
          {errors.employeeId && <div className="err-txt">{errors.employeeId}</div>}
        </div>
        <div>
          <label className="lbl">Department <span className="req">*</span></label>
          <select name="department" value={form.department} onChange={hi}
            className={`fi ${errors.department ? 'err-f' : ''}`}>
            <option value="">Select Department</option>
            {DEPTS.map(d => <option key={d}>{d}</option>)}
          </select>
          {errors.department && <div className="err-txt">{errors.department}</div>}
        </div>
        <div>
          <label className="lbl">Training Module <span className="req">*</span></label>
          <select name="trainingModule" value={form.trainingModule} onChange={hi}
            className={`fi ${errors.trainingModule ? 'err-f' : ''}`}>
            <option value="">Select Module</option>
            {MODULES.map(m => <option key={m}>{m}</option>)}
          </select>
          {errors.trainingModule && <div className="err-txt">{errors.trainingModule}</div>}
        </div>
        <div>
          <label className="lbl">Training Type <span className="req">*</span></label>
          <select name="trainingType" value={form.trainingType} onChange={hi}
            className={`fi ${errors.trainingType ? 'err-f' : ''}`}>
            <option value="">Select Type</option>
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
          {errors.trainingType && <div className="err-txt">{errors.trainingType}</div>}
        </div>
        <div>
          <label className="lbl">Status <span className="req">*</span></label>
          <select name="status" value={form.status} onChange={hi}
            className={`fi ${errors.status ? 'err-f' : ''}`}>
            <option value="">Select Status</option>
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Pending">Pending</option>
          </select>
          {errors.status && <div className="err-txt">{errors.status}</div>}
        </div>
        <div>
          <label className="lbl">Issue Date {isC && <span className="req">*</span>}</label>
          <input name="issueDate" type="date" value={form.issueDate} onChange={hi}
            className={`fi ${errors.issueDate ? 'err-f' : ''}`} />
          {errors.issueDate && <div className="err-txt">{errors.issueDate}</div>}
        </div>
        <div>
          <label className="lbl">Certificate Document {isC && <span className="req">*</span>}</label>
          <div className={`file-btn ${fileName ? 'chosen' : ''}`}
            onClick={() => document.getElementById('certFile').click()}>
            📎 {fileName || 'UPLOAD CERTIFICATE'}
            <input type="file" id="certFile" accept=".pdf,.jpg,.jpeg,.png"
              style={{ display: 'none' }} onChange={hf} />
          </div>
          {errors.certificateFile && <div className="err-txt">{errors.certificateFile}</div>}
        </div>
        <div>
          <label className="lbl">Instructor <span className="req">*</span></label>
          <input name="instructor" value={form.instructor} onChange={hi}
            className={`fi ${errors.instructor ? 'err-f' : ''}`} placeholder="e.g. NIC Agartala Cell" />
          {errors.instructor && <div className="err-txt">{errors.instructor}</div>}
        </div>
        <div>
          <label className="lbl">Certificate Number <span className="req">*</span></label>
          <input name="certificateNumber" value={form.certificateNumber} onChange={hi}
            className={`fi ${errors.certificateNumber ? 'err-f' : ''}`} placeholder="e.g. TR-CS-2026-0891" />
          {errors.certificateNumber && <div className="err-txt">{errors.certificateNumber}</div>}
        </div>
        <div className="full">
          <label className="lbl">Remarks / Comments</label>
          <textarea name="remarks" value={form.remarks} onChange={hi}
            className="fi" rows={3} placeholder="Add learning notes or performance comments..." />
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-sub" onClick={submit} disabled={busy}>
          {busy ? '⏳ Submitting...' : '📤 Submit Record'}
        </button>
        <button className="btn-rst" onClick={reset}>↺ Reset Form</button>
      </div>
    </div>
  )
}
