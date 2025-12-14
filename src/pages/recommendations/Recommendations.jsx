import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

const doctors = [
  { id:1, name: 'Dr. Aisha Rahman', spec: 'Cardiology', exp: 12, edu: 'MD, ABC Medical College', rating: 4.8, score: 92 },
  { id:2, name: 'Dr. Carlos Mendez', spec: 'Dermatology', exp: 9, edu: 'MBBS, XYZ University', rating: 4.6, score: 86 },
  { id:3, name: 'Dr. Priya Mehta', spec: 'Orthopedics', exp: 15, edu: 'MS Orthopedics, DEF Institute', rating: 4.9, score: 95 },
  { id:4, name: 'Dr. Harish Patel', spec: 'General Practice', exp: 7, edu: 'MBBS, GHI College', rating: 4.5, score: 80 }
]

function Stars({value}){
  const full = Math.floor(value)
  const half = value - full >= 0.5
  return (
    <div className="flex items-center gap-1 text-yellow-500">
      {Array.from({length: full}).map((_,i)=> <svg key={i} className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z"/></svg>)}
      {half && <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z"/></svg>}
    </div>
  )
}

export default function Recommendations(){
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  // filter based on aiCategory if available
  const filtered = state.aiCategory ? doctors.filter(d => d.spec === state.aiCategory) : doctors
  const sorted = [...filtered].sort((a,b)=> b.score - a.score)

  function requestConsultation(doc){
    dispatch({ type: 'SET_SELECTED_PROFESSIONAL', payload: doc })
    // create a mock consultation request and add to global state
    const id = Date.now()
    const request = {
      id,
      category: state.aiCategory || doc.spec,
      city: state.healthcareType === 'human' ? 'Unknown' : 'Unknown',
      contact: state.issueDescription ? 'Via app' : 'N/A',
      status: 'pending'
    }
    dispatch({ type: 'ADD_CONSULTATION_REQUEST', payload: request })
    // show a simple success by navigating to consultations (or stay here and show message)
    navigate('/consultations')
  }
  return (
    <div className="min-h-screen bg-background px-4 py-10 flex items-start justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center">
          <h2 className="text-3xl font-extrabold text-text-primary">Recommended Professionals</h2>
          <p className="mt-2 muted">Proficiency is calculated based on experience, user feedback, and successful consultations. (Prototype)</p>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {sorted.map(doc => (
            <div key={doc.id} className="card flex items-center justify-between">
              <div>
                <div className="flex items-baseline gap-3">
                  <div className="text-lg font-semibold text-text-primary">{doc.name}</div>
                  <div className="text-sm muted">{doc.spec}</div>
                </div>
                <div className="text-sm muted mt-1">{doc.edu} • {doc.exp} yrs</div>
                <div className="mt-2 flex items-center gap-3">
                  <Stars value={doc.rating} />
                  <div className="text-sm muted">{doc.rating} • Proficiency: <span className="font-medium text-text-primary">{doc.score}</span></div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="text-sm muted">Rank {sorted.indexOf(doc)+1}</div>
                <div className="flex gap-2">
                  <button onClick={()=> requestConsultation(doc)} className="px-3 py-2 rounded-md btn-primary text-sm">Request</button>
                  <Link to="/contact" className="px-3 py-2 rounded-md border border-divider text-sm">View</Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h4 className="text-sm font-semibold">Future Scope</h4>
          <ul className="mt-2 text-sm muted list-disc list-inside">
            <li>Insurance claim verification using blockchain</li>
            <li>Medicine supply chain tracking (fake medicine prevention)</li>
            <li>Government health scheme integration</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
