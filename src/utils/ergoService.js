// Minimal ergo service using ergo-lib-wasm-browser. This is a best-effort implementation
// that attempts to build a verification box and submit it via the connected wallet.
// NOTE: Wallet implementations vary; this code tries multiple common method names and
// falls back to explorer-based UTXO fetching where possible. Expect iteration during live testing.

let wasm = null

export async function initWasm(){
  if(wasm) return wasm
  wasm = await import('ergo-lib-wasm-browser')
  return wasm
}

async function fetchUnspentFromExplorer(address){
  // Attempt Ergoscan/testnet API (best-effort). The endpoint may vary by provider.
  const urls = [
    `https://api-testnet.ergoplatform.org/addresses/${address}/unspentBoxes`,
    `https://testnet.ergoplatform.org/api/addresses/${address}/unspentBoxes`,
    `https://api.ergoplatform.com/addresses/${address}/unspentBoxes`,
  ]
  for(const url of urls){
    try{
      const res = await fetch(url)
      if(!res.ok) continue
      const data = await res.json()
      if(Array.isArray(data) && data.length) return data
    }catch(e){}
  }
  return []
}

async function tryWalletUnspent(address){
  if(!window.ergo) return []
  const names = ['get_utxos', 'get_utxos_by_address', 'get_unspent_boxes', 'get_utxosForAddress', 'get_unspent_boxes_by_address']
  for(const n of names){
    try{
      const fn = window.ergo[n]
      if(typeof fn === 'function'){
        const res = await fn(address)
        if(Array.isArray(res) && res.length) return res
      }
    }catch(e){}
  }
  return []
}

export async function fetchUnspentBoxes(address){
  // Try wallet first, then explorer
  const fromWallet = await tryWalletUnspent(address)
  if(fromWallet && fromWallet.length) return fromWallet
  const fromExplorer = await fetchUnspentFromExplorer(address)
  return fromExplorer
}

export function shortAddress(addr){
  if(!addr) return ''
  if(addr.length <= 10) return addr
  return `${addr.slice(0,4)}…${addr.slice(-4)}`
}

export async function buildAndSubmitVerification({professionalAddress, signerAddress, dispatch, onProgress}){
  // professionalAddress == wallet address used as identity
  await initWasm()
  if(!window.ergo) throw new Error('no_wallet')

  onProgress && onProgress('Fetching UTXOs')
  const utxos = await fetchUnspentBoxes(signerAddress)
  if(!utxos || utxos.length === 0) throw new Error('no_utxos')

  onProgress && onProgress('Building transaction (local)')
  // We construct a simple transaction that creates one output box with registers R4..R7.
  // For safety and simplicity we pick the first UTXO as input and send a small value back as change.

  // NOTE: constructing raw Ergo transactions requires detailed handling of ErgoBox format
  // and the wasm API. Different wallets expect different signing formats. We'll build a
  // simplified JSON tx structure and then request the wallet to sign & submit it, trying
  // a couple of common wallet API names.

  const timestamp = Math.floor(Date.now()/1000)
  const registers = {
    R4: professionalAddress,
    R5: 'VERIFIED',
    R6: String(timestamp),
    R7: 'MediTrust'
  }

  // Choose an input box and set outputs: create a verification box with minimal value
  const input = utxos[0]
  const fee = 1000000 // 1 ERG = 1e9 nanoERG; 1_000_000 here is minimal for demo; actual fee will be checked by wallet
  // compute remaining value
  const inputValue = Number(input.value || input.amount || input.valueNano || input.boxValue || 0)
  const outValue = Math.max(1000000, inputValue - fee)

  const outputs = [
    {
      value: outValue,
      // put registers as raw strings; wallet may interpret registers differently
      registers
    }
  ]

  // Try wallet signing APIs
  onProgress && onProgress('Requesting wallet to sign transaction')
  const signNames = ['sign_tx', 'signTx', 'signTransaction']
  let signed = null
  for(const name of signNames){
    try{
      const fn = window.ergo[name]
      if(typeof fn === 'function'){
        // Some wallets accept an object with outputs; others require reduced tx hex. We'll try outputs form first.
        signed = await fn({outputs})
        if(signed) break
      }
    }catch(e){
      // continue
    }
  }

  if(!signed){
    // Some wallets provide a `sign` that accepts a different structure or require an unsigned tx built by wasm.
    // At this point, signal that manual testing is required and return early.
    throw new Error('sign_failed')
  }

  // submit signed tx
  onProgress && onProgress('Submitting transaction')
  let txId = null
  const submitNames = ['submit_tx', 'submitTx', 'send_tx', 'submitTransaction']
  for(const name of submitNames){
    try{
      const fn = window.ergo[name]
      if(typeof fn === 'function'){
        const res = await fn(signed)
        // some wallets return tx id directly, others return an object
        txId = typeof res === 'string' ? res : (res && res.txId) ? res.txId : txId
        if(txId) break
      }
    }catch(e){}
  }

  if(!txId){
    // As fallback, if 'signed' looks like a signed transaction in hex, try the submit endpoint (ergo node)
    throw new Error('submit_failed')
  }

  onProgress && onProgress('Transaction submitted')
  return { txId }
}

export async function findVerificationBox(professionalAddress){
  // Try explorer endpoints to find a box that contains our verification registers
  const urls = [
    `https://api-testnet.ergoplatform.org/addresses/${professionalAddress}/boxes`,
    `https://testnet.ergoplatform.org/api/addresses/${professionalAddress}/boxes`,
    `https://api.ergoplatform.com/addresses/${professionalAddress}/boxes`
  ]
  for(const url of urls){
    try{
      const res = await fetch(url)
      if(!res.ok) continue
      const data = await res.json()
      if(!Array.isArray(data)) continue
      for(const box of data){
        // additionalRegisters may contain R4..R7; try to match R4==address and R5=='VERIFIED'
        const regs = box.additionalRegisters || {}
        const getVal = (r) => {
          if(!regs[r]) return null
          if(regs[r].renderedValue) return regs[r].renderedValue
          if(typeof regs[r] === 'string') return regs[r]
          // fallback: try to parse as utf8 hex
          try{
            const hex = regs[r].value || regs[r]
            if(typeof hex === 'string' && hex.startsWith('0x')){
              // strip 0x
              const clean = hex.slice(2)
              const bytes = clean.match(/.{1,2}/g).map(h=>parseInt(h,16))
              return String.fromCharCode(...bytes)
            }
          }catch(e){}
          return null
        }
        const r4 = getVal('R4')
        const r5 = getVal('R5')
        if(r4 && r5 && r4.includes(professionalAddress) && r5.includes('VERIFIED')){
          return { txId: box.txId || box.transactionId }
        }
      }
    }catch(e){
      // continue
    }
  }
  return null
}

export function explorerTxLink(txId){
  if(!txId) return null
  return `https://explorer.ergoplatform.com/en/transactions/${txId}?network=TestNet`
}

export function explorerAddressLink(address){
  if(!address) return null
  return `https://explorer.ergoplatform.com/en/addresses/${address}`
}

export async function addressExistsOnMainnet(address){
  if(!address) return false
  const urls = [
    `https://api.ergoplatform.org/addresses/${address}`,
    `https://api.ergoplatform.org/addresses/${address}/boxes`,
    `https://explorer.ergoplatform.com/api/addresses/${address}`,
    `https://sigmaspace.io/api/addresses/${address}`
  ]
  for(const url of urls){
    try{
      const res = await fetch(url)
      if(!res.ok) continue
      const json = await res.json()
      // If the explorer returns an object with address or boxes array — treat as existing
      if(json && (json.address || json.addressId || Array.isArray(json) || json.totalBoxes !== undefined || json.items !== undefined)){
        return true
      }
    }catch(e){
      // just continue to other endpoints
    }
  }
  return false
}
