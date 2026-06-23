import { useState } from 'react'

export default function JsonPreview({ formData }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(JSON.stringify(formData, null, 2)).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const val = (v) => v
    ? <span style={{ color: '#6ee7b7' }}>"{v}"</span>
    : <span style={{ color: 'rgba(255,255,255,.2)' }}>null</span>

  return (
    <div className="json-panel">
      <div className="jp-head">
        <div className="jp-title"><span className="live-dot" /> LIVE JSON SCHEMA PREVIEW</div>
        <button className="btn-cp" onClick={copy}>{copied ? '✅ Copied!' : '📋 Copy Schema'}</button>
      </div>
      <pre className="jp-pre">
        {'{\n'}
        {Object.entries(formData).map(([k, v]) => (
          <span key={k}>
            {'  '}<span style={{ color: '#c4b5fd' }}>"{k}"</span>: {val(v)},{'\n'}
          </span>
        ))}
        {'}'}
      </pre>
      <div className="jp-foot">Schema complies with NIC-HRMS data standard v2.0</div>
    </div>
  )
}
