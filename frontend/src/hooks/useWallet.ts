import { useState, useCallback } from 'react'
import { isConnected, getPublicKey, signTransaction } from '@stellar/freighter-api'
import { NETWORK_PASSPHRASE } from '../lib/contract'

export function useWallet() {
  const [publicKey, setPublicKey] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const connect = useCallback(async () => {
    setConnecting(true)
    setError(null)
    try {
      const { isConnected: connected } = await isConnected()
      if (!connected) {
        setError('Freighter wallet not found. Please install the extension.')
        return
      }
      const { publicKey: key, error: pkError } = await getPublicKey()
      if (pkError || !key) {
        setError(pkError ?? 'Failed to get public key')
        return
      }
      setPublicKey(key)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection failed')
    } finally {
      setConnecting(false)
    }
  }, [])

  const disconnect = useCallback(() => {
    setPublicKey(null)
    setError(null)
  }, [])

  const sign = useCallback(
    async (xdr: string) => {
      const { signedTransaction, error: signError } = await signTransaction(xdr, {
        networkPassphrase: NETWORK_PASSPHRASE,
      })
      if (signError) throw new Error(signError)
      return signedTransaction
    },
    [],
  )

  return { publicKey, connecting, error, connect, disconnect, sign }
}
