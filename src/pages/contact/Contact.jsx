import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function Contact(){
  const { state } = useApp()
  const currentId = state.currentRequestId
  const request = state.consultationRequests.find(r => r.id === currentId)
  return (
    <div className="min-h-screen bg-background px-4 py-10 flex items-start justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center">
          <h2 className="text-3xl font-extrabold text-text-primary">Interaction Placeholder</h2>
          <p className="mt-2 muted">This is a prototype interaction interface.</p>
        </header>

        <div className="grid grid-cols-1 gap-4">
            <div className="card-lg">
            <h3 className="text-lg font-semibold text-text-primary">Chat (placeholder)</h3>
            <div className="mt-4 border border-divider rounded p-4 muted">Chats are not live in this prototype. This area is reserved for future real-time interactions.</div>
            {request && (
              <div className="mt-4 text-sm muted">Active request: {request.category} • {request.city} • Contact: {request.contact}</div>
            )}
          </div>

          <div className="card-lg">
            <h3 className="text-lg font-semibold text-text-primary">Schedule a Call (placeholder)</h3>
            <div className="mt-4 border border-divider rounded p-4 muted">Call scheduling UI placeholder. No actual calls are made in this demo.</div>
          </div>

          <div className="flex justify-end">
            <Link to="/recommendations" className="px-4 py-2 rounded-md btn-primary">Back to recommendations</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
