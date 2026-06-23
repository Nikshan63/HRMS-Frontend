export default function Hero({ setActivePage }) {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-pill">
          <span className="hero-pill-dot">🎓</span>
          FINANCE DEPARTMENT &bull; GOVERNMENT OF TRIPURA
        </div>
        <h1>TRAINING &amp; <span>LEARNING</span><br />MANAGEMENT</h1>
        <p>Digital Training Records &amp; Certification Management. View, record, and maintain details of ongoing, completed, and pending government training modules across departments.</p>
        <div className="hero-btns">
          <button className="hbtn-p" onClick={() => document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' })}>
            📋 Submit Record
          </button>
          <button className="hbtn-o" onClick={() => setActivePage('officer')}>
            👁 Reporting Officer View
          </button>
        </div>
      </div>
    </section>
  )
}
