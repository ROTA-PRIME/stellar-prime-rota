import { Router } from 'express'

const router = Router()

// In-memory store — replace with on-chain reads via sorobanRpc in production
const shifts = []
let nextId = 1

router.get('/', (_req, res) => {
  res.json({ shifts, total: shifts.length })
})

router.get('/:id', (req, res) => {
  const shift = shifts.find((s) => s.id === Number(req.params.id))
  if (!shift) return res.status(404).json({ error: 'shift not found' })
  res.json(shift)
})

router.post('/', (req, res) => {
  const { employee, start_time, end_time, role } = req.body
  if (!employee || !start_time || !end_time || !role) {
    return res.status(400).json({ error: 'employee, start_time, end_time, and role are required' })
  }
  if (end_time <= start_time) {
    return res.status(400).json({ error: 'end_time must be after start_time' })
  }

  const shift = {
    id: nextId++,
    employee,
    start_time: Number(start_time),
    end_time: Number(end_time),
    role,
    active: true,
    created_at: new Date().toISOString(),
  }
  shifts.push(shift)
  res.status(201).json(shift)
})

router.delete('/:id', (req, res) => {
  const shift = shifts.find((s) => s.id === Number(req.params.id))
  if (!shift) return res.status(404).json({ error: 'shift not found' })
  shift.active = false
  res.json(shift)
})

export default router
