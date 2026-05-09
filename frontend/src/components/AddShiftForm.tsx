import { useState, FormEvent } from 'react'

interface AddShiftFormProps {
  publicKey: string | null
  onSubmit: (data: { employee: string; start_time: number; end_time: number; role: string }) => Promise<void>
}

const ROLES = ['Engineer', 'Manager', 'Operator', 'Analyst', 'Support', 'Designer']

export function AddShiftForm({ publicKey, onSubmit }: AddShiftFormProps) {
  const [employee, setEmployee] = useState(publicKey ?? '')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [role, setRole] = useState(ROLES[0])
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!employee || !startDate || !endDate) return
    setSubmitting(true)
    setError(null)
    try {
      await onSubmit({
        employee,
        start_time: Math.floor(new Date(startDate).getTime() / 1000),
        end_time: Math.floor(new Date(endDate).getTime() / 1000),
        role,
      })
      setStartDate('')
      setEndDate('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add shift')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <h2 style={styles.heading}>Add Shift</h2>

      <label style={styles.label}>
        Employee Address
        <input
          style={styles.input}
          value={employee}
          onChange={(e) => setEmployee(e.target.value)}
          placeholder="G..."
          required
        />
      </label>

      <div style={styles.row}>
        <label style={styles.label}>
          Start
          <input
            style={styles.input}
            type="datetime-local"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </label>
        <label style={styles.label}>
          End
          <input
            style={styles.input}
            type="datetime-local"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </label>
      </div>

      <label style={styles.label}>
        Role
        <select style={styles.input} value={role} onChange={(e) => setRole(e.target.value)}>
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </label>

      {error && <p style={styles.error}>{error}</p>}

      <button style={styles.submit} type="submit" disabled={submitting || !publicKey}>
        {submitting ? 'Submitting...' : 'Add Shift'}
      </button>

      {!publicKey && <p style={styles.hint}>Connect your wallet to add shifts</p>}
    </form>
  )
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    background: '#0d1526',
    border: '1px solid #1e2d4a',
    borderRadius: '12px',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxWidth: '560px',
  },
  heading: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#e2e8f0',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    fontSize: '0.8rem',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  input: {
    background: '#0a0e1a',
    border: '1px solid #1e2d4a',
    borderRadius: '6px',
    color: '#e2e8f0',
    padding: '0.5rem 0.75rem',
    fontSize: '0.9rem',
    outline: 'none',
    width: '100%',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  },
  submit: {
    background: '#1e40af',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.65rem',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: 500,
  },
  error: {
    color: '#f87171',
    fontSize: '0.85rem',
  },
  hint: {
    color: '#475569',
    fontSize: '0.8rem',
    textAlign: 'center',
  },
}
