import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import IdentityVerification from '../components/IdentityVerification'
import MainnetVerifier from '../components/MainnetVerifier'
import MarkOnChainButton from '../components/MarkOnChainButton'

const Card = ({ children }) => (
  <div className="card-lg">{children}</div>
)

export default function Professional() {
  const { state, dispatch } = useApp()
  const [professionalType, setProfessionalType] = useState(null) // 'human' | 'veterinary'
  const [step, setStep] = useState(1)

  // Basic Info
  const [fullName, setFullName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('')

  // Credentials
  const [regNumber, setRegNumber] = useState('')
  const [issuingAuthority, setIssuingAuthority] = useState('')
  const [yearReg, setYearReg] = useState('')
  const [qualification, setQualification] = useState('MBBS')
  const [specialization, setSpecialization] = useState('')

  // Practice details
  const [clinicName, setClinicName] = useState('')
  const [timings, setTimings] = useState('')
  const [fee, setFee] = useState('')
  const [languages, setLanguages] = useState('')

  // Documents
  const [degreeFile, setDegreeFile] = useState(null)
  const [regProofFile, setRegProofFile] = useState(null)

  // Verification statuses: 'idle' | 'submitted' | 'in-progress' | 'verified' | 'failed'
  const [degreeStatus, setDegreeStatus] = useState('idle')
  const [regStatus, setRegStatus] = useState('idle')
  const [verificationStatus, setVerificationStatus] = useState('idle')

  useEffect(() => {
    if (degreeFile) setDegreeStatus('submitted')
  }, [degreeFile])
  useEffect(() => {
    if (regProofFile) setRegStatus('submitted')
  }, [regProofFile])

  const step1Valid = useMemo(() => {
    return fullName.trim() && mobile.trim() && email.trim() && regNumber.trim() && issuingAuthority.trim() && yearReg.trim() && qualification && specialization.trim()
  }, [fullName, mobile, email, regNumber, issuingAuthority, yearReg, qualification, specialization])

  const step2Valid = useMemo(() => {
    return degreeFile && regProofFile
  }, [degreeFile, regProofFile])

  function handleVerify() {
    if (!step2Valid) return
    setVerificationStatus('in-progress')
    // simulate short processing
    setTimeout(() => {
      setVerificationStatus('verified')
      setDegreeStatus('verified')
      setRegStatus('verified')
      setStep(3)
    }, 1800)
  }

  function resetAll() {
    setProfessionalType(null)
    setStep(1)
    setFullName('')
    setMobile('')
    setEmail('')
    setAddress('')
    setAge('')
    setGender('')
    setRegNumber('')
    setIssuingAuthority('')
    setYearReg('')
    setQualification('MBBS')
    setSpecialization('')
    setClinicName('')
    setTimings('')
    setFee('')
    setLanguages('')
    setDegreeFile(null)
    setRegProofFile(null)
    setDegreeStatus('idle')
    setRegStatus('idle')
    setVerificationStatus('idle')
  }

  return (
    <div className="min-h-screen bg-background px-4 py-10 flex items-start justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center">
            <div className="flex items-center justify-center gap-4">
              <h2 className="text-2xl font-extrabold text-text-primary">Professional Onboarding</h2>
            {state.isOnchainVerified ? (
              <span className="badge-verified"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg> Anchored On-Chain</span>
            ) : state.isIdentityVerified ? (
              <span className="px-3 py-1 rounded bg-surface text-text-primary font-semibold">Identity Verified</span>
            ) : null}
            {/* Show mainnet verifier demo for the verified address when on the professional page. */}
            <div className="ml-4">
              <MainnetVerifier />
            </div>
          </div>
          <p className="mt-1 muted max-w-2xl mx-auto">Submit your credentials for verification. This demo simulates the verification process — no documents are sent to any backend.</p>
        </header>

        {/* TOP ACTIONS (Header-level) */}
        <div className="flex items-start justify-between">
          <div></div>
          <div className="flex items-center gap-4">
            <div className="text-sm muted">Incoming requests: <span className="font-semibold text-primary">{state.consultationRequests.length}</span></div>
            <Link to="/consultations" className="px-3 py-2 rounded-md btn-primary">View Consultation Requests</Link>
          </div>
        </div>

        {/* Step 1: Blockchain Identity Verification */}
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-text-primary font-semibold">1</div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-primary">Step 1 — Blockchain Identity</h3>
              <p className="mt-1 muted">Verify your identity using a compatible wallet to proceed with professional onboarding.</p>
            </div>
          </div>
          <div className="w-full">
            <div className="card">
              <IdentityVerification />
            </div>
          </div>
        </div>

        {/* Step 2: Select Professional Category */}
        <div className="space-y-4 mt-6">
          <div className="flex items-start gap-4">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-text-primary font-semibold">2</div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-primary">Step 2 — Choose Professional Category</h3>
              <p className="mt-1 muted">Choose the role that best describes your practice. This enables the appropriate forms and fields.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`card p-6 ${!state.isIdentityVerified && !state.isOnchainVerified ? 'opacity-60' : ''} ${professionalType === 'human' ? 'ring-2 ring-primary/30' : ''}`}>
              <div className="flex flex-col h-full">
                <h4 className="text-xl font-semibold">Human Healthcare Professional</h4>
                <p className="mt-2 muted">Doctors and human healthcare specialists.</p>
                <div className="mt-auto">
                  <button
                    type="button"
                    className={`w-full px-4 py-2 rounded-md ${state.isIdentityVerified || state.isOnchainVerified ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => { setProfessionalType('human'); setStep(1) }}
                    disabled={!state.isIdentityVerified && !state.isOnchainVerified}
                    title={!state.isIdentityVerified && !state.isOnchainVerified ? 'Complete Step 1: Verify identity' : ''}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>

            <div className={`card p-6 ${!state.isIdentityVerified && !state.isOnchainVerified ? 'opacity-60' : ''} ${professionalType === 'veterinary' ? 'ring-2 ring-primary/30' : ''}`}>
              <div className="flex flex-col h-full">
                <h4 className="text-xl font-semibold">Veterinary Professional</h4>
                <p className="mt-2 muted">Veterinarians and animal healthcare professionals.</p>
                <div className="mt-auto">
                  <button
                    type="button"
                    className={`w-full px-4 py-2 rounded-md ${state.isIdentityVerified || state.isOnchainVerified ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => { setProfessionalType('veterinary'); setStep(1) }}
                    disabled={!state.isIdentityVerified && !state.isOnchainVerified}
                    title={!state.isIdentityVerified && !state.isOnchainVerified ? 'Complete Step 1: Verify identity' : ''}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {professionalType && (
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface text-text-primary font-semibold">3</div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-text-primary">Step 3 — Next Actions</h3>
                <p className="mt-1 muted">Now complete your professional details, upload credential documents, and verify to anchor your identity.</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-block px-3 py-1 rounded-full bg-surface text-text-primary">Step {step} of 3</span>
                <h3 className="text-lg font-semibold text-text-primary">{step === 1 ? 'Professional Details' : step === 2 ? 'Document Upload' : 'Verification Status'}</h3>
              </div>
              <div className="flex items-center gap-3">
                <button className="muted hover:underline" onClick={resetAll}>Start over</button>
                <Link to="/" className="text-primary hover:underline">← Home</Link>
              </div>
            </div>

            {step === 1 && (
              <form className="grid grid-cols-1 gap-6" onSubmit={(e) => { e.preventDefault(); if (step1Valid) setStep(2) }}>
                <Card>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Full legal name</label>
                      <input value={fullName} onChange={e => setFullName(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Mobile number</label>
                      <input value={mobile} onChange={e => setMobile(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Email address</label>
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Address / City</label>
                      <input value={address} onChange={e => setAddress(e.target.value)} className="mt-1 block w-full rounded-md input-dark" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Age</label>
                      <input type="number" min="18" value={age} onChange={e => setAge(e.target.value)} className="mt-1 block w-full rounded-md input-dark" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Gender</label>
                      <select value={gender} onChange={e => setGender(e.target.value)} className="mt-1 block w-full rounded-md input-dark">
                        <option value="">Select</option>
                        <option>Female</option>
                        <option>Male</option>
                        <option>Non-binary</option>
                        <option>Prefer not to say</option>
                      </select>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h4 className="text-sm font-semibold text-text-secondary">Professional Credentials</h4>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Medical registration number</label>
                      <input value={regNumber} onChange={e => setRegNumber(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Issuing medical authority</label>
                      <input value={issuingAuthority} onChange={e => setIssuingAuthority(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Year of registration</label>
                      <input type="number" value={yearReg} onChange={e => setYearReg(e.target.value)} className="mt-1 block w-full rounded-md input-dark" required />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Highest qualification</label>
                      <select value={qualification} onChange={e => setQualification(e.target.value)} className="mt-1 block w-full rounded-md input-dark">
                        <option>MBBS</option>
                        <option>MD</option>
                        <option>MS</option>
                        <option>BDS</option>
                        <option>BAMS</option>
                        <option>BVSc / DVM</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-text-secondary">Specialization</label>
                      <input value={specialization} onChange={e => setSpecialization(e.target.value)} className="mt-1 block w-full rounded-md border-divider shadow-sm p-2" required />
                    </div>
                  </div>
                </Card>

                <Card>
                  <h4 className="text-sm font-semibold text-text-secondary">Practice Details</h4>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Clinic / Hospital name</label>
                      <input value={clinicName} onChange={e => setClinicName(e.target.value)} className="mt-1 block w-full rounded-md border-divider shadow-sm p-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Available timings</label>
                      <input value={timings} onChange={e => setTimings(e.target.value)} placeholder="e.g. Mon-Fri 9:00-14:00" className="mt-1 block w-full rounded-md border-divider shadow-sm p-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Consultation fee</label>
                      <input value={fee} onChange={e => setFee(e.target.value)} placeholder="e.g. 30 USD" className="mt-1 block w-full rounded-md border-divider shadow-sm p-2" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Languages spoken</label>
                      <input value={languages} onChange={e => setLanguages(e.target.value)} placeholder="e.g. English, Spanish" className="mt-1 block w-full rounded-md border-divider shadow-sm p-2" />
                    </div>
                  </div>
                </Card>

                <div className="flex items-center justify-between">
                  <div className="text-sm muted">All information remains on your device for this demo.</div>
                  <div>
                    <button type="button" className="mr-3 px-4 py-2 rounded-md border border-divider btn-secondary" onClick={() => setProfessionalType(null)}>Cancel</button>
                    <button type="submit" disabled={!step1Valid} className={`px-4 py-2 rounded-md ${step1Valid ? 'btn-primary' : 'bg-card text-text-secondary cursor-not-allowed'}`}>Next</button>
                  </div>
                </div>
              </form>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <Card>
                  <h4 className="text-sm font-semibold text-text-secondary">Credential Verification Documents</h4>
                  <p className="mt-2 text-sm muted">Upload copies of your degree and registration. Files are kept locally for this demo.</p>

                  <div className="mt-4 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Medical degree certificate</label>
                      <input type="file" accept=".pdf,.jpg,.png" onChange={e => setDegreeFile(e.target.files?.[0] ?? null)} className="mt-1" />
                      {degreeFile && (
                        <div className="mt-2 inline-flex items-center gap-3 px-3 py-1 rounded bg-surface text-text-primary">
                          <span className="font-medium">{degreeFile.name}</span>
                          <span className="text-xs muted">{degreeStatus === 'submitted' ? 'Submitted for Verification' : degreeStatus}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary">Medical registration proof</label>
                      <input type="file" accept=".pdf,.jpg,.png" onChange={e => setRegProofFile(e.target.files?.[0] ?? null)} className="mt-1" />
                      {regProofFile && (
                        <div className="mt-2 inline-flex items-center gap-3 px-3 py-1 rounded bg-surface text-text-primary">
                          <span className="font-medium">{regProofFile.name}</span>
                          <span className="text-xs muted">{regStatus === 'submitted' ? 'Submitted for Verification' : regStatus}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>

                <div className="flex items-center justify-between">
                  <div className="text-sm muted">Once documents are submitted, you may initiate the verification step.</div>
                  <div>
                    <button className="mr-3 px-4 py-2 rounded-md border border-divider btn-secondary" onClick={() => setStep(1)}>Back</button>
                    <button className={`px-4 py-2 rounded-md ${step2Valid ? 'btn-primary' : 'bg-card text-text-secondary cursor-not-allowed'}`} onClick={handleVerify} disabled={!step2Valid || verificationStatus === 'in-progress'}>
                      {verificationStatus === 'in-progress' ? 'Verification In Progress...' : 'Verify'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <Card>
                  <h4 className="text-lg font-semibold text-text-primary">Verification Status</h4>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">Degree</div>
                        <div className="text-sm muted">{degreeFile ? degreeFile.name : 'No file'}</div>
                      </div>
                      <div className="text-sm text-primary font-semibold">{degreeStatus === 'verified' ? 'Credentials Verified' : degreeStatus}</div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">Registration proof</div>
                        <div className="text-sm muted">{regProofFile ? regProofFile.name : 'No file'}</div>
                      </div>
                      <div className="text-sm text-primary font-semibold">{regStatus === 'verified' ? 'Credentials Verified' : regStatus}</div>
                    </div>
                  </div>
                </Card>

                <Card>
                  <h4 className="text-sm font-semibold text-text-secondary">Trust & anchoring</h4>
                  <p className="mt-2 text-sm muted">Once verified, professional identity is anchored on blockchain to prevent impersonation. (Non-technical note: this is informational for demo purposes.)</p>
                </Card>

                <div className="flex items-center justify-end gap-3">
                  <button className="px-4 py-2 rounded-md border border-divider btn-secondary" onClick={() => setStep(2)}>Back</button>
                  {!state.isOnchainVerified && state.isIdentityVerified && degreeStatus === 'verified' && regStatus === 'verified' && (
                    <MarkOnChainButton onSuccess={(txId)=>{ dispatch({ type: 'SET_ONCHAIN_TX', payload: txId }); dispatch({ type: 'SET_ONCHAIN_VERIFIED', payload: true }) }} />
                  )}
                  <button className="px-4 py-2 rounded-md btn-primary" onClick={resetAll}>Finish</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
