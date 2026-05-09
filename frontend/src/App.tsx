import { useState } from 'react'
import { Header } from './components/Header'
import { ShiftCard } from './components/ShiftCard'
import { AddShiftForm } from './components/AddShiftForm'
import { useWallet } from './hooks/useWallet'
import { useShifts } from './hooks/useShifts'

type Tab = 'shifts' | 'add'

export default function App() {
  const [tab, setTab] = useState<Tab>('shifts')
  const { publicKey, connecting, error: walletError, connect, disconnect } = useWallet()
  const { shifts, loading, error: shiftsError, addShift, deactivateShift } = useShifts()

  return (
    <div style={styles.root}>
      <Header
        publicKey={publicKey}
        connecting={connecting}
        onConnect={connect}
        onDisconnect={disconnect}
      />

      {walletError && <div style={styles.banner}>{walletError}</div>}

      <main style={styles.main}>
        <nav style={styles.tabs}>
          <button
            style={{ ...styles.tab, ...(tab === 'shifts' ? styles.activeTab : {}) }}
            onClick={() => setTab('shifts')}
          >
            Shifts
            <span style={styles.badge}>{shifts.filter((s) => s.active).length}</span>
          </button>
          <button
            style={{ ...styles.tab, ...(tab === 'add' ? styles.activeTab : {}) }}
            onClick={() => setTab('add')}
          >
            Add Shift
          </button>
        </nav>

        {tab === 'shifts' && (
          <section>
            {loading && <p style={styles.muted}>Loading shifts...</p>}
            {shiftsError && <p style={styles.error}>{shiftsError}</p>}
            {!loading && shifts.length === 0 && (
              <p style={styles.muted}>No shifts yet. Add one to get started.</p>
            )}
            <div style={styles.grid}>
              {shifts.map((shift) => (
                <ShiftCard
                  key={shift.id}
                  shift={shift}
                  onDeactivate={publicKey ? deactivateShift : undefined}
                />
              ))}
            </div>
          </section>
        )}

        {tab === 'add' && (
          <AddShiftForm
            publicKey={publicKey}
            onSubmit={async (data) => {
              await addShift(data)
              setTab('shifts')
            }}
          />
        )}
      </main>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  root: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  main: {
    flex: 1,
    padding: '2rem',
    maxWidth: '1100px',
    margin: '0 auto',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  tabs: {
    display: 'flex',
    gap: '0.5rem',
    borderBottom: '1px solid #1e2d4a',
    paddingBottom: '1rem',
  },
  tab: {
    background: 'transparent',
    border: '1px solid transparent',
    color: '#64748b',
    cursor: 'pointer',
    fontSize: '0.9rem',
    padding: '0.4rem 1rem',
    borderRadius: '6px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },
  activeTab: {
    border: '1px solid #1e3a5f',
    color: '#7dd3fc',
    background: '#0d1526',
  },
  badge: {
    background: '#1e3a5f',
    color: '#7dd3fc',
    borderRadius: '999px',
    padding: '0 0.4rem',
    fontSize: '0.75rem',
    fontWeight: 600,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1rem',
    marginTop: '0.5rem',
  },
  muted: {
    color: '#475569',
    fontSize: '0.9rem',
    textAlign: 'center',
    padding: '3rem 0',
  },
  error: {
    color: '#f87171',
    fontSize: '0.9rem',
    textAlign: 'center',
    padding: '1rem 0',
  },
  banner: {
    background: '#7f1d1d',
    color: '#fca5a5',
    padding: '0.5rem 2rem',
    fontSize: '0.85rem',
  },
}
