import { useState } from 'react'
import './css/contact_section.css'

const RELATIONSHIP_OPTIONS = [
  'Guardian',
  'Grandparent',
  'Uncle',
  'Aunt',
  'Sibling',
  'Cousin',
  'Family Friend',
  'Other',
]

const INITIAL_STATE = {
  guardianName: '',
  parentEmail: '',
  parentPhone: '',
  guardianAddress: '',
  emergencyName: '',
  relationship: '',
  emergencyPhone: '',
  emergencyAddress: '',
}

// Phone icon shown in the section header badge.
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function ContactSection({ initialData, onSubmit }) {
  const [form, setForm] = useState({ ...INITIAL_STATE, ...initialData })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function validate() {
    const next = {}
    if (!form.guardianName.trim()) next.guardianName = 'Parent / Guardian name is required.'
    if (!form.parentPhone.trim()) next.parentPhone = 'Parent phone is required.'
    if (form.parentEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.parentEmail)) {
      next.parentEmail = 'Enter a valid email address.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    if (onSubmit) onSubmit(form)
  }

  function handleReset() {
    setForm({ ...INITIAL_STATE, ...initialData })
    setErrors({})
  }

  return (
    <section className="contact-section">
      {/* Section header */}
      <header className="cs-header">
        <div className="cs-header-left">
          <span className="cs-badge">
            <PhoneIcon />
          </span>
          <div>
            <h2 className="cs-title">Contact &amp; Emergency Information</h2>
            <p className="cs-subtitle">
              Provide emergency contact details for the university&apos;s records
            </p>
          </div>
        </div>
        <span className="cs-pill">Section 9 of 11</span>
      </header>

      {/* Card */}
      <form className="cs-card" onSubmit={handleSubmit} noValidate>
        {/* Parent / Guardian Details */}
        <div className="cs-group cs-group--parent">
          <h3 className="cs-group-title cs-group-title--parent">Parent / Guardian Details</h3>

          <div className="cs-grid">
            <div className="cs-field">
              <label className="cs-label cs-label--parent" htmlFor="guardianName">
                Parent / Guardian Name <span className="cs-req">*</span>
              </label>
              <input
                id="guardianName"
                name="guardianName"
                type="text"
                value={form.guardianName}
                onChange={handleChange}
                placeholder="e.g. Mrs. Funke Adeyemi"
                className={`cs-input${errors.guardianName ? ' cs-input--error' : ''}`}
              />
              {errors.guardianName && <p className="cs-error">{errors.guardianName}</p>}
            </div>

            <div className="cs-field">
              <label className="cs-label cs-label--parent" htmlFor="parentEmail">
                Parent Email
              </label>
              <input
                id="parentEmail"
                name="parentEmail"
                type="email"
                value={form.parentEmail}
                onChange={handleChange}
                placeholder="parent@example.com"
                className={`cs-input${errors.parentEmail ? ' cs-input--error' : ''}`}
              />
              {errors.parentEmail && <p className="cs-error">{errors.parentEmail}</p>}
            </div>

            <div className="cs-field">
              <label className="cs-label cs-label--parent" htmlFor="parentPhone">
                Parent Phone <span className="cs-req">*</span>
              </label>
              <input
                id="parentPhone"
                name="parentPhone"
                type="tel"
                value={form.parentPhone}
                onChange={handleChange}
                placeholder="+234 800 000 0000"
                className={`cs-input${errors.parentPhone ? ' cs-input--error' : ''}`}
              />
              {errors.parentPhone && <p className="cs-error">{errors.parentPhone}</p>}
            </div>

            <div className="cs-field">
              <label className="cs-label cs-label--parent" htmlFor="guardianAddress">
                Guardian Address
              </label>
              <textarea
                id="guardianAddress"
                name="guardianAddress"
                rows={3}
                value={form.guardianAddress}
                onChange={handleChange}
                placeholder="Full home address of guardian"
                className="cs-input cs-textarea"
              />
            </div>
          </div>
        </div>

        {/* Emergency Contact (non-parent) */}
        <div className="cs-group cs-group--emergency">
          <h3 className="cs-group-title cs-group-title--emergency">
            Emergency Contact (non-parent)
          </h3>

          <div className="cs-grid">
            <div className="cs-field">
              <label className="cs-label cs-label--emergency" htmlFor="emergencyName">
                Contact Name
              </label>
              <input
                id="emergencyName"
                name="emergencyName"
                type="text"
                value={form.emergencyName}
                onChange={handleChange}
                placeholder="e.g. Dr. Emeka Okafor"
                className="cs-input cs-input--warm"
              />
            </div>

            <div className="cs-field">
              <label className="cs-label cs-label--emergency" htmlFor="relationship">
                Relationship
              </label>
              <select
                id="relationship"
                name="relationship"
                value={form.relationship}
                onChange={handleChange}
                className={`cs-input cs-input--warm cs-select${
                  form.relationship ? '' : ' cs-select--placeholder'
                }`}
              >
                <option value="">-- Select --</option>
                {RELATIONSHIP_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="cs-field">
              <label className="cs-label cs-label--emergency" htmlFor="emergencyPhone">
                Emergency Phone
              </label>
              <input
                id="emergencyPhone"
                name="emergencyPhone"
                type="tel"
                value={form.emergencyPhone}
                onChange={handleChange}
                placeholder="+234 800 000 0000"
                className="cs-input cs-input--warm"
              />
            </div>

            <div className="cs-field">
              <label className="cs-label cs-label--emergency" htmlFor="emergencyAddress">
                Emergency Contact Address
              </label>
              <textarea
                id="emergencyAddress"
                name="emergencyAddress"
                rows={3}
                value={form.emergencyAddress}
                onChange={handleChange}
                placeholder="Address of emergency contact"
                className="cs-input cs-input--warm cs-textarea"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="cs-actions">
          <button type="submit" className="cs-btn cs-btn--primary">
            Save Contact Info
          </button>
          <button type="button" className="cs-btn cs-btn--reset" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </section>
  )
}

export default ContactSection
