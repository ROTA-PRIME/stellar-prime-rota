import { useState, useEffect, useCallback } from 'react'
import { BACKEND_URL } from '../lib/contract'

export interface Shift {
  id: number
  employee: string
  start_time: number
  end_time: number
  role: string
  active: boolean
}

export function useShifts() {
  const [shifts, setShifts] = useState<Shift[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchShifts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${BACKEND_URL}/api/shifts`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      setShifts(data.shifts ?? [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch shifts')
    } finally {
      setLoading(false)
    }
  }, [])

  const addShift = useCallback(
    async (payload: { employee: string; start_time: number; end_time: number; role: string }) => {
      const res = await fetch(`${BACKEND_URL}/api/shifts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? `HTTP ${res.status}`)
      }
      await fetchShifts()
    },
    [fetchShifts],
  )

  const deactivateShift = useCallback(
    async (id: number) => {
      const res = await fetch(`${BACKEND_URL}/api/shifts/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? `HTTP ${res.status}`)
      }
      await fetchShifts()
    },
    [fetchShifts],
  )

  useEffect(() => {
    fetchShifts()
  }, [fetchShifts])

  return { shifts, loading, error, fetchShifts, addShift, deactivateShift }
}
