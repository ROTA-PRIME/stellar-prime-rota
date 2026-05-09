import { WalletConnect } from './WalletConnect'

interface HeaderProps {
  publicKey: string | null
  connecting: boolean
  onConnect: () => void
  onDisconnect: () => void
}

export function Header({ publicKey, connecting, onConnect, onDisconnect }: HeaderProps) {
  return (
    <header style={styles.header}>
      <div style={styles.brand}>
        <span style={styles.logo}>✦</span>
        <span style={styles.title}>stellar-rota-prime</span>
      </div>
      <WalletConnect
        publicKey={publicKey}
        connecting={connecting}
        onConnect={onConnect}
        onDisconnect={onDisconnect}
      />
    </header>
  )
}

const styles: Record<string, React.CSSProperties> = {
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem 2rem',
    borderBottom: '1px solid #1e2d4a',
    background: '#0d1526',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  logo: {
    fontSize: '1.5rem',
    color: '#7dd3fc',
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: 600,
    letterSpacing: '0.02em',
    color: '#e2e8f0',
  },
}
