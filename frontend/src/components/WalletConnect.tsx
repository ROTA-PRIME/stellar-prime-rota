interface WalletConnectProps {
  publicKey: string | null
  connecting: boolean
  onConnect: () => void
  onDisconnect: () => void
}

export function WalletConnect({ publicKey, connecting, onConnect, onDisconnect }: WalletConnectProps) {
  if (publicKey) {
    const short = `${publicKey.slice(0, 6)}...${publicKey.slice(-4)}`
    return (
      <div style={styles.connected}>
        <span style={styles.dot} />
        <span style={styles.address}>{short}</span>
        <button style={styles.disconnectBtn} onClick={onDisconnect}>
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <button style={styles.connectBtn} onClick={onConnect} disabled={connecting}>
      {connecting ? 'Connecting...' : 'Connect Freighter'}
    </button>
  )
}

const styles: Record<string, React.CSSProperties> = {
  connected: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: '#0f2038',
    border: '1px solid #1e3a5f',
    borderRadius: '8px',
    padding: '0.4rem 0.75rem',
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: '#34d399',
    flexShrink: 0,
  },
  address: {
    fontSize: '0.85rem',
    fontFamily: 'monospace',
    color: '#94a3b8',
  },
  disconnectBtn: {
    background: 'transparent',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    fontSize: '0.8rem',
    padding: '0 0.25rem',
  },
  connectBtn: {
    background: '#1e40af',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.5rem 1rem',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: 500,
  },
}
