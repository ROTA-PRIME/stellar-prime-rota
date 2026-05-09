import { Shift } from '../hooks/useShifts'

interface ShiftCardProps {
  shift: Shift
  onDeactivate?: (id: number) => void
}

function formatTs(ts: number) {
  return new Date(ts * 1000).toLocaleString()
}

export function ShiftCard({ shift, onDeactivate }: ShiftCardProps) {
  const short = `${shift.employee.slice(0, 6)}...${shift.employee.slice(-4)}`

  return (
    <div style={{ ...styles.card, opacity: shift.active ? 1 : 0.5 }}>
      <div style={styles.topRow}>
        <span style={styles.role}>{shift.role}</span>
        <span style={shift.active ? styles.activeBadge : styles.inactiveBadge}>
          {shift.active ? 'Active' : 'Inactive'}
        </span>
      </div>

      <div style={styles.field}>
        <span style={styles.label}>Employee</span>
        <span style={styles.mono}>{short}</span>
      </div>

      <div style={styles.timeRow}>
        <div style={styles.field}>
          <span style={styles.label}>Start</span>
          <span style={styles.value}>{formatTs(shift.start_time)}</span>
        </div>
        <div style={styles.field}>
          <span style={styles.label}>End</span>
          <span style={styles.value}>{formatTs(shift.end_time)}</span>
        </div>
      </div>

      {shift.active && onDeactivate && (
        <button style={styles.deactivateBtn} onClick={() => onDeactivate(shift.id)}>
          Deactivate
        </button>
      )}
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: '#0d1526',
    border: '1px solid #1e2d4a',
    borderRadius: '12px',
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  role: {
    fontWeight: 600,
    fontSize: '1rem',
    color: '#7dd3fc',
  },
  activeBadge: {
    background: '#064e3b',
    color: '#34d399',
    borderRadius: '999px',
    padding: '0.2rem 0.6rem',
    fontSize: '0.75rem',
    fontWeight: 600,
  },
  inactiveBadge: {
    background: '#1e293b',
    color: '#64748b',
    borderRadius: '999px',
    padding: '0.2rem 0.6rem',
    fontSize: '0.75rem',
    fontWeight: 600,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.15rem',
  },
  timeRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '0.75rem',
  },
  label: {
    fontSize: '0.7rem',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  value: {
    fontSize: '0.85rem',
    color: '#94a3b8',
  },
  mono: {
    fontSize: '0.85rem',
    fontFamily: 'monospace',
    color: '#94a3b8',
  },
  deactivateBtn: {
    background: 'transparent',
    border: '1px solid #7f1d1d',
    color: '#f87171',
    borderRadius: '6px',
    padding: '0.35rem 0.75rem',
    cursor: 'pointer',
    fontSize: '0.8rem',
    alignSelf: 'flex-end',
  },
}
