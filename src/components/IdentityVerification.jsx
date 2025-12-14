import React, { useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

function shortAddress(addr){
  if(!addr) return ''
  if(addr.length <= 10) return addr
  return `${addr.slice(0,4)}…${addr.slice(-4)}`
}

export default function IdentityVerification(){
  const { state, dispatch } = useApp()
  const [providerDetected, setProviderDetected] = useState(false)
  const [status, setStatus] = useState('idle') // idle | requesting | verified | cancelled | error
  const [message, setMessage] = useState('')

  useEffect(()=>{
    // detect provider
    const has = typeof window !== 'undefined' && !!window.ergo
    setProviderDetected(has)
  }, [])

  async function handleVerify(){
    setMessage('')
    if(!providerDetected){
      setMessage('Blockchain identity verification requires a compatible wallet.')
      return
    }

    setStatus('requesting')
    try{
      // Request permission - many Ergo wallets expose enable()
      if(!window.ergo) throw new Error('no_provider')
      // Do not auto-connect - call enable to request permission
      const enabled = await window.ergo.enable()

      // Try to read public address from a few common API shapes
      let address = null

      // helper to try function names safely
      async function tryCall(obj, fnName){
        try{
          if(!obj || !obj[fnName]) return null
          const res = await obj[fnName]()
          return res
        }catch(e){
          return null
        }
      }

      // Try several approaches
      const attempts = [
        () => tryCall(enabled, 'get_change_address'),
        () => tryCall(window.ergo, 'get_change_address'),
        () => tryCall(enabled, 'get_used_addresses'),
        () => tryCall(window.ergo, 'get_used_addresses'),
        () => tryCall(enabled, 'get_unused_addresses'),
        () => tryCall(window.ergo, 'get_unused_addresses'),
      ]

      for(const fn of attempts){
        const res = await fn()
        if(res){
          if(Array.isArray(res) && res.length>0){
            address = res[0]
            break
          }
          if(typeof res === 'string'){
            address = res
            break
          }
        }
      }

      if(!address){
        // as a last resort, try reading any address property
        if(enabled && enabled.address) address = enabled.address
      }

      if(!address){
        setStatus('error')
        setMessage('Could not read wallet address. Please ensure the wallet grants address access and try again.')
        return
      }

      // store in global state
      dispatch({ type: 'SET_WALLET_ADDRESS', payload: address })
      dispatch({ type: 'SET_IDENTITY_VERIFIED', payload: true })
      setStatus('verified')
      setMessage('Identity verified successfully.')

    }catch(err){
      // user rejected or other error
      const text = (err && err.message && err.message.toLowerCase().includes('user rejected')) || (err && err.message && err.message.toLowerCase().includes('denied')) ? 'Identity verification was cancelled.' : 'Identity verification was cancelled.'
      setStatus('cancelled')
      setMessage(text)
    }
  }

  function handleInstall(){
    window.open('https://nautiluswallet.io', '_blank')
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-md font-semibold text-text-primary">Blockchain Identity Verification</h4>
          <p className="mt-1 text-sm muted">Use your wallet to verify your identity. No transactions are performed.</p>
        </div>
        <div>
          {state.isIdentityVerified ? (
            <div className="inline-flex items-center gap-3">
              <span className="badge-verified"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg> Verified On-Chain</span>
              <div className="text-sm muted font-mono">{shortAddress(state.walletAddress)}</div>
            </div>
          ) : (
            <div className="text-sm muted">Not verified</div>
          )}
        </div>
      </div>

      <div className="mt-4">
        {!providerDetected && (
          <div className="p-3 bg-surface rounded">
            <p className="text-sm muted">Blockchain identity verification requires a compatible wallet.</p>
            <div className="mt-2">
              <button className="px-3 py-2 rounded-md btn-primary" onClick={handleInstall}>Install Wallet</button>
            </div>
          </div>
        )}

        {providerDetected && !state.isIdentityVerified && (
          <div className="flex items-center gap-3">
            <button className={`px-4 py-2 rounded-md ${providerDetected ? 'btn-primary' : 'bg-card text-text-secondary cursor-not-allowed'}`} onClick={handleVerify} disabled={!providerDetected || status === 'requesting'}>
              {status === 'requesting' ? 'Requesting permission...' : 'Verify Identity'}
            </button>
            <button className="px-3 py-2 rounded-md border border-divider text-sm" onClick={()=>{setStatus('idle'); setMessage('')}}>Cancel</button>
          </div>
        )}

        {state.isIdentityVerified && (
          <div className="mt-3">
            <button disabled className="px-4 py-2 rounded-md bg-secondary text-black">Identity Verified</button>
          </div>
        )}

        {message && (
          <div className="mt-3 text-sm muted">{message}</div>
        )}
      </div>
    </div>
  )
}
