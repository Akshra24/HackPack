import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function Consultations(){
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const requests = state.consultationRequests || []

  function handleAccept(id){
    dispatch({ type: 'UPDATE_REQUEST_STATUS', payload: { id, status: 'accepted' } })
    dispatch({ type: 'SET_CURRENT_REQUEST_ID', payload: id })
    navigate('/contact')
  }

  function handleReject(id){
    dispatch({ type: 'UPDATE_REQUEST_STATUS', payload: { id, status: 'rejected' } })
  }

  return (
    <div className="min-h-screen bg-background px-4 py-10 flex items-start justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center">
          <h2 className="text-3xl font-extrabold text-text-primary">Consultation Requests</h2>
          <p className="mt-2 muted">Nearby incoming consultation requests. This is a demo-only view for professionals.</p>
        </header>

        <div className="grid grid-cols-1 gap-4">
          {requests.length === 0 && <div className="card text-sm muted">No requests at this time.</div>}
          {requests.map(r => (
            <div key={r.id} className="card flex items-center justify-between">
              <div>
                <div className="text-sm text-text-primary font-medium">{r.category}</div>
                <div className="text-sm muted">Location: {r.city} • Contact: {r.contact}</div>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-3 py-2 rounded-md btn-primary text-sm" onClick={()=> handleAccept(r.id)}>Accept</button>
                <button className="px-3 py-2 rounded-md border border-divider text-sm" onClick={()=> handleReject(r.id)}>Reject</button>
              </div>
            </div>
          ))}

          {accepted.length > 0 && (
            <div className="card">
              <h4 className="text-sm font-semibold">Accepted Requests</h4>
              <ul className="mt-2 text-sm muted list-disc list-inside">
                {accepted.map(id => <li key={id}>Request {id} — actions available: <Link to="/contact" className="text-primary hover:underline">Start Chat</Link> | <Link to="/contact" className="text-primary hover:underline">Schedule Call</Link></li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
