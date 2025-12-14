import React, { useEffect, useState } from 'react'
import { addressExistsOnMainnet, explorerAddressLink } from '../utils/ergoService'

const VERIFIED_MAINNET_ADDRESS = '9g7i2CuBWohMJSdafeAYCYYA38REsVzhEBnkK4JRT2puRszBJRq'

function shortAddress(addr){
  if(!addr) return ''
  if(addr.length <= 10) return addr
  return `${addr.slice(0,6)}…${addr.slice(-6)}`
}

export default function MainnetVerifier({ address }){
  const [exists, setExists] = useState(false)
  const [loading, setLoading] = useState(false)
  const [checkedFor, setCheckedFor] = useState(null)

  useEffect(() => {
    let mounted = true
    async function check(addr){
      if(!addr) return
      setLoading(true)
      const ex = await addressExistsOnMainnet(addr)
      if(!mounted) return
      setExists(!!ex)
      setCheckedFor(addr)
      setLoading(false)
    }
    // If no explicit address prop is provided, check the known VERIFIED_MAINNET_ADDRESS
    check(address || VERIFIED_MAINNET_ADDRESS)
    return () => { mounted = false }
  }, [address])

  if(!checkedFor) return null
  if(loading) return <div className="text-sm muted">Checking blockchain identity…</div>
  if(!exists) return null

  const displayAddress = shortAddress(checkedFor)
  const explorerLink = explorerAddressLink(checkedFor)

  return (
    <div className="inline-flex items-center gap-3">
      <span className="badge-verified"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg> Verified on Blockchain</span>
      <a className="text-sm muted font-mono hover:underline" href={explorerLink} target="_blank" rel="noreferrer" title={checkedFor}>{displayAddress}</a>
    </div>
  )
}
