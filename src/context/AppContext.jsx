import React, { createContext, useContext, useReducer, useEffect } from 'react'

const initialState = {
  role: null, // 'user' | 'professional'
  issueDescription: '',
  healthcareType: null, // 'human' | 'animal'
  aiCategory: null,
  selectedProfessional: null,
  walletAddress: null,
  isIdentityVerified: false,
  onchainTxId: null,
  isOnchainVerified: false,
  consultationRequests: [], // { id, category, city, contact, status }
  currentRequestId: null
}

const STORAGE_KEY = 'meditrust_app_state_v1'

function reducer(state, action){
  switch(action.type){
    case 'SET_ROLE': return { ...state, role: action.payload }
    case 'SET_ISSUE': return { ...state, issueDescription: action.payload }
    case 'SET_HEALTHCARE_TYPE': return { ...state, healthcareType: action.payload }
    case 'SET_AI_CATEGORY': return { ...state, aiCategory: action.payload }
    case 'SET_SELECTED_PROFESSIONAL': return { ...state, selectedProfessional: action.payload }
    case 'SET_WALLET_ADDRESS': return { ...state, walletAddress: action.payload }
    case 'SET_IDENTITY_VERIFIED': return { ...state, isIdentityVerified: action.payload }
    case 'SET_ONCHAIN_TX': return { ...state, onchainTxId: action.payload }
    case 'SET_ONCHAIN_VERIFIED': return { ...state, isOnchainVerified: action.payload }
    case 'ADD_CONSULTATION_REQUEST': return { ...state, consultationRequests: [...state.consultationRequests, action.payload] }
    case 'UPDATE_REQUEST_STATUS': return { ...state, consultationRequests: state.consultationRequests.map(r => r.id === action.payload.id ? { ...r, status: action.payload.status } : r) }
    case 'SET_CURRENT_REQUEST_ID': return { ...state, currentRequestId: action.payload }
    case 'RESET': return initialState
    default: return state
  }
}

const AppContext = createContext()

export function AppProvider({ children }){
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try{
      const raw = sessionStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : init
    }catch(e){
      return init
    }
  })

  useEffect(() => {
    try{
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    }catch(e){}
  }, [state])

  const value = { state, dispatch }
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(){
  return useContext(AppContext)
}
