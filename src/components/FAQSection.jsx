import { useState } from 'react'

const FAQS = [
  { q: 'How do I register for a training module?', a: 'Log in with your Employee ID and password, navigate to the Training Module section, select your desired course, and click "Enrol Now". Your department nodal officer will receive an auto-notification.' },
  { q: 'What should I do if my certificate is not generated after completing training?', a: 'Certificates are auto-generated within 48 hours. If not received, raise a ticket at helpdesk.hrms.tripura@nic.in with your Employee ID and course name.' },
  { q: 'Can I attend a training from a department other than my own?', a: 'Yes, with prior approval from your Head of Department (HoD). Submit the inter-departmental training request form through the portal before enrolling.' },
  { q: 'How is training completion updated in my service record?', a: 'Upon completion and certificate upload, status is updated in your official service record within 3 working days.' },
  { q: 'What happens if I miss the training deadline or fail the assessment?', a: 'You may re-enrol for the next available batch. A maximum of 3 attempts per module per calendar year are allowed.' },
  { q: 'How do I upload a certificate from an external training?', a: 'Go to Training Module → My Records → Upload Certificate. Attach a scanned PDF or image (max 5MB), fill certificate number and issue date, then click Submit.' },
  { q: 'Who is the nodal officer for training queries in Tripura?', a: 'Each department has a designated Training Nodal Officer (TNO) listed in the portal under Department Directory. For system issues, contact NIC Agartala at nic-agartala@nic.in.' },
  { q: 'Is attendance recorded for offline classroom training?', a: 'Yes, digitally by the training coordinator using the HRMS Attendance Module. Employees must scan their government ID or enter Employee ID at the venue.' },
  { q: 'Can training records be downloaded for promotion reviews?', a: 'Yes, verified records can be downloaded as digitally signed PDFs under My Training History → Download Report. Accepted for DPC, ACR, and promotion reviews.' },
  { q: 'What is the validity of a training certificate?', a: 'Compliance certificates (Cyber Security, RTI) are valid 2 years. Skill-based certificates are valid 3 years. Renewal reminders are sent 30 days before expiry.' },
]

export default function FAQSection() {
  const [open, setOpen] = useState(null)
  return (
    <div className="faq-wrap" id="faq">
      <div className="sec-title" style={{ marginBottom: 6 }}>Frequently Asked Questions (FAQs)</div>
      <p className="sec-sub">Quick answers to common system questions and portal concerns.</p>
      {FAQS.map((f, i) => (
        <div key={i} className="faq-item">
          <button className="faq-q" onClick={() => setOpen(open===i ? null : i)}>
            {f.q}
            <div className={`faq-ic ${open===i ? 'open' : ''}`}>+</div>
          </button>
          <div className={`faq-ans ${open===i ? 'open' : ''}`}><p>{f.a}</p></div>
        </div>
      ))}
    </div>
  )
}
