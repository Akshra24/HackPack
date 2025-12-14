import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { buildAndSubmitVerification, findVerificationBox, explorerTxLink } from '../utils/ergoService'

export default function MarkOnChainButton({ onSuccess }) {
  const { state, dispatch } = useApp()
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState('')
  const [error, setError] = useState(null)
  const [txId, setTxId] = useState(null)

  const handleClick = async () => {
    setError(null)
    setTxId(null)
    setLoading(true)
    setProgress('Initializing wallet...')
    try {
      const signerAddress = state.walletAddress
      const professionalAddress = state.selectedProfessional?.address || state.walletAddress
      const result = await buildAndSubmitVerification({
        professionalAddress,
        signerAddress,
        dispatch,
        onProgress: (msg) => setProgress(msg)
      })
      const returnedTx = result?.txId || result
      setTxId(returnedTx)
      onSuccess && onSuccess(returnedTx)
      setProgress('Transaction submitted — polling for confirmation')

      // Poll explorer to confirm the verification box appears
      let found = null
      for(let i=0;i<6;i++){
        setProgress(`Checking explorer (attempt ${i+1}/6)`)
        found = await findVerificationBox(professionalAddress)
        if(found && found.txId) break
        await new Promise(r => setTimeout(r, 4000))
      }
      if(found && found.txId){
        setProgress('Verification confirmed on-chain')
        dispatch({ type: 'SET_ONCHAIN_VERIFIED', payload: true })
      } else {
        setProgress('Verification submitted — may take a few minutes to appear on explorer')
      }
    } catch (err) {
      console.error('Mark on-chain failed', err)
      setError(err?.message || String(err))
    } finally {
      setLoading(false)
    }
  }

  const explorerTx = explorerTxLink(txId)

  return (
    <div className="flex flex-col items-end space-y-2">
      <button
        className="px-4 py-2 rounded-md btn-primary disabled:opacity-60"
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Mark Verified On-Chain'}
      </button>
      {progress && <div className="text-sm muted">{progress}</div>}
      {error && <div className="text-sm text-red-600">Error: {error}</div>}
      {txId && (
        <div className="text-sm">
          ✅ Submitted: <a className="underline text-primary" href={explorerTx} target="_blank" rel="noreferrer">View on Explorer</a>
        </div>
      )}
    </div>
  )
}
