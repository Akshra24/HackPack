import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function Analysis(){
  const { state, dispatch } = useApp()
  const navigate = useNavigate()
  const description = state.issueDescription || 'No description provided. Go to /user and submit a sample issue for demo.'

  // On mount create and store a mock AI category if not present
  useEffect(() => {
    if (!state.aiCategory){
      const categories = ['Cardiology','Dermatology','Orthopedics','Veterinary Care']
      const suggested = categories[Math.floor(Math.random()*categories.length)]
      dispatch({ type: 'SET_AI_CATEGORY', payload: suggested })
    }
  }, [])

  function goToRecommendations(){
    // ensure category exists
    if (!state.aiCategory) return
    navigate('/recommendations')
  }

  return (
    <div className="min-h-screen bg-background px-4 py-10 flex items-start justify-center">
      <div className="w-full max-w-4xl space-y-6">
        <header className="text-center">
          <h2 className="text-3xl font-extrabold text-text-primary">Health Concern Analysis</h2>
          <p className="mt-2 muted">AI-assisted categorization (prototype) — suggestions are mock and for demo only.</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          <div className="card-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">Submitted Concern</h3>
              <div className="text-sm muted">Step 2 of 4</div>
            </div>
            <p className="mt-3 text-text-primary">{description}</p>
          </div>

          <div className="card-lg">
            <h3 className="text-lg font-semibold text-text-primary">Suggested Category</h3>
            <div className="mt-3 inline-flex items-center gap-3">
              <span className="px-3 py-2 rounded bg-surface text-primary font-semibold">{state.aiCategory}</span>
              <span className="text-sm muted">(AI-assisted categorization — prototype)</span>
            </div>
            <p className="mt-4 text-sm muted">This is an assisted suggestion for demo purposes only. No real AI analysis or data leaves your device.</p>
          </div>

          <div className="flex justify-end">
            <button className="px-4 py-2 rounded-md btn-primary" onClick={goToRecommendations}>View Recommended Professionals</button>
          </div>
        </div>
      </div>
    </div>
  )
}
