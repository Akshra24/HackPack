import React, { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const Section = ({ title, children }) => (
  <section className="card-lg">
    <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
    <div className="mt-4 space-y-4">{children}</div>
  </section>
)

export default function User() {
  const [flow, setFlow] = useState(null) // 'human' | 'animal'
  const [submitted, setSubmitted] = useState(false)

  // Human fields
  const [fullName, setFullName] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')
  const [location, setLocation] = useState('')
  const [languages, setLanguages] = useState('')
  const [contactNumber, setContactNumber] = useState('')
  const [email, setEmail] = useState('')

  // Animal fields
  const [petType, setPetType] = useState('Dog')
  const [petAge, setPetAge] = useState('')

  // Shared
  const [issue, setIssue] = useState('')

  // Consents (required)
  const [consentShare, setConsentShare] = useState(false)
  const [consentControl, setConsentControl] = useState(false)
  const [consentRevoke, setConsentRevoke] = useState(false)

  const humanValid = useMemo(() => {
    return (
      fullName.trim() && age.trim() && gender && location.trim() && languages.trim() && contactNumber.trim() && email.trim() && issue.trim() && consentShare && consentControl && consentRevoke
    )
  }, [fullName, age, gender, location, languages, contactNumber, email, issue, consentShare, consentControl, consentRevoke])

  const animalValid = useMemo(() => {
    return petType && petAge.trim() && issue.trim() && consentShare && consentControl && consentRevoke
  }, [petType, petAge, issue, consentShare, consentControl, consentRevoke])

  const canSubmit = flow === 'human' ? humanValid : flow === 'animal' ? animalValid : false

  function handleSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return
    // Frontend-only demo: show confirmation
    setSubmitted(true)
  }

  function resetForm() {
    setFlow(null)
    setSubmitted(false)
    setFullName('')
    setAge('')
    setGender('')
    setLocation('')
    setLanguages('')
    setContactNumber('')
    setEmail('')
    setPetType('Dog')
    setPetAge('')
    setIssue('')
    setConsentShare(false)
    setConsentControl(false)
    setConsentRevoke(false)
  }

  return (
    <div className="min-h-screen bg-background px-4 py-10 flex items-start justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center">
          <h2 className="text-3xl font-extrabold text-text-primary">User Dashboard</h2>
          <p className="mt-2 muted max-w-2xl mx-auto">Share your health concern securely with verified professionals. Your privacy and control are our top priorities.</p>
        </header>

        {!flow && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="card-lg cursor-pointer hover:shadow-md" role="button" tabIndex={0} onClick={() => setFlow('human')}>
              <h3 className="text-xl font-semibold text-text-primary">Human Healthcare</h3>
              <p className="mt-2 muted">Consult with verified doctors and specialists.</p>
            </div>

            <div className="card-lg cursor-pointer hover:shadow-md" role="button" tabIndex={0} onClick={() => setFlow('animal')}>
              <h3 className="text-xl font-semibold text-text-primary">Animal / Veterinary Healthcare</h3>
              <p className="mt-2 muted">Get help for pets from verified veterinarians.</p>
            </div>
          </div>
        )}

        {flow && (
          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">{flow === 'human' ? 'Human Healthcare' : 'Animal / Veterinary Healthcare'}</h3>
              <div className="flex items-center gap-3">
                <button type="button" className="muted hover:underline" onClick={() => setFlow(null)}>Change</button>
                <Link to="/" className="text-primary hover:underline">← Home</Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {flow === 'human' && (
                <div className="space-y-4">
                  <Section title="Basic Information">
                    <div>
                      <label className="block text-sm font-medium text-text-primary">Full name</label>
                      <input value={fullName} onChange={e => setFullName(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-text-primary">Age</label>
                        <input type="number" min="0" value={age} onChange={e => setAge(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary">Gender</label>
                        <select value={gender} onChange={e => setGender(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required>
                          <option value="">Select</option>
                          <option>Female</option>
                          <option>Male</option>
                          <option>Non-binary</option>
                          <option>Prefer not to say</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary">Location</label>
                        <input value={location} onChange={e => setLocation(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary">Preferred languages</label>
                      <input value={languages} onChange={e => setLanguages(e.target.value)} placeholder="e.g. English, Spanish" className="mt-1 block w-full rounded-md input-dark" />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary">Contact number</label>
                        <input value={contactNumber} onChange={e => setContactNumber(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary">Email address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                      </div>
                    </div>
                  </Section>

                  <Section title="Consent (required)">
                    <div className="flex items-start">
                      <input id="consentShare" type="checkbox" checked={consentShare} onChange={e => setConsentShare(e.target.checked)} className="mt-1" />
                        <label htmlFor="consentShare" className="ml-3 text-sm text-text-primary">I allow sharing my issue with verified doctors.</label>
                    </div>

                    <div className="flex items-start">
                      <input id="consentControl" type="checkbox" checked={consentControl} onChange={e => setConsentControl(e.target.checked)} className="mt-1" />
                      <label htmlFor="consentControl" className="ml-3 text-sm text-text-secondary">I understand I control who can access my records.</label>
                    </div>

                    <div className="flex items-start">
                      <input id="consentRevoke" type="checkbox" checked={consentRevoke} onChange={e => setConsentRevoke(e.target.checked)} className="mt-1" />
                      <label htmlFor="consentRevoke" className="ml-3 text-sm text-text-secondary">I can revoke access at any time.</label>
                    </div>

                    <p className="mt-2 text-xs muted">We only share information with verified professionals as part of your request. You control what is shared and may revoke access at any time. No data is stored on blockchain or shared outside the verified network for this demo.</p>
                  </Section>
                </div>
              )}

              {flow === 'animal' && (
                <div className="space-y-4">
                  <Section title="Pet Information">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Pet type</label>
                      <select value={petType} onChange={e => setPetType(e.target.value)} className="mt-1 block w-full rounded-md input-dark">
                        <option>Dog</option>
                        <option>Cat</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Pet age</label>
                      <input value={petAge} onChange={e => setPetAge(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>
                  </Section>

                  <Section title="Consent (required)">
                    <div className="flex items-start">
                      <input id="consentShareA" type="checkbox" checked={consentShare} onChange={e => setConsentShare(e.target.checked)} className="mt-1" />
                      <label htmlFor="consentShareA" className="ml-3 text-sm text-text-secondary">I allow sharing this concern with verified veterinarians.</label>
                    </div>

                    <div className="flex items-start">
                      <input id="consentControlA" type="checkbox" checked={consentControl} onChange={e => setConsentControl(e.target.checked)} className="mt-1" />
                      <label htmlFor="consentControlA" className="ml-3 text-sm text-text-secondary">I understand I control who can access these records.</label>
                    </div>

                    <div className="flex items-start">
                      <input id="consentRevokeA" type="checkbox" checked={consentRevoke} onChange={e => setConsentRevoke(e.target.checked)} className="mt-1" />
                      <label htmlFor="consentRevokeA" className="ml-3 text-sm text-text-secondary">I can revoke access at any time.</label>
                    </div>

                    <p className="mt-2 text-xs muted">Privacy-first sharing with verified veterinarians only.</p>
                  </Section>
                </div>
              )}

              <div className="lg:col-span-2">
                <Section title="Describe your health issue">
                  <label className="sr-only">Describe your health issue</label>
                  <textarea value={issue} onChange={e => setIssue(e.target.value)} rows={6} placeholder="Describe symptoms, duration, or concerns in detail." className="mt-1 block w-full rounded-md border-divider shadow-sm p-3" required />
                </Section>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm muted">By submitting you confirm this information may be shared with verified professionals you select.</div>
              <div className="flex items-center gap-3">
                <button type="button" className="px-4 py-2 rounded-md border border-divider text-text-primary bg-card" onClick={resetForm}>Reset</button>
                <button type="submit" disabled={!canSubmit} className={`px-5 py-2 rounded-md font-medium ${canSubmit ? 'btn-primary' : 'bg-card text-text-secondary cursor-not-allowed'}`}>
                  Submit
                </button>
              </div>
            </div>
          </form>
        )}

        {submitted && (
          <div className="card-lg">
            <h3 className="text-lg font-semibold text-text-primary">Thank you</h3>
            <p className="mt-2 muted">Your concern has been securely shared with verified professionals.</p>
            <div className="mt-4 flex items-center gap-3">
              <button className="px-4 py-2 rounded-md btn-primary" onClick={() => { resetForm(); setFlow(null) }}>Done</button>
              <FindSpecialistButton flow={flow} issue={issue} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function FindSpecialistButton({ flow, issue }){
  const { dispatch } = useApp()
  const navigate = useNavigate()

  function go() {
    if (!issue || !flow) return
    dispatch({ type: 'SET_ISSUE', payload: issue })
    dispatch({ type: 'SET_HEALTHCARE_TYPE', payload: flow })
    navigate('/analysis')
  }

  return (
    <button className="px-4 py-2 rounded-md border border-divider btn-secondary" onClick={go}>Find Appropriate Specialist</button>
  )
}
