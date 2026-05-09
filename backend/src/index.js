import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { horizon, sorobanRpc } from './services/stellar.js'
import shiftsRouter from './routes/shifts.js'

const app = express()
const PORT = process.env.PORT ?? 3000

app.use(cors())
app.use(express.json())

app.locals.horizon = horizon
app.locals.sorobanRpc = sorobanRpc

app.use('/api/shifts', shiftsRouter)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'stellar-rota-prime', timestamp: new Date().toISOString() })
})

app.get('/api/network', async (_req, res) => {
  try {
    const ledgers = await horizon.ledgers().order('desc').limit(1).call()
    const latest = ledgers.records[0]
    res.json({
      network: process.env.NETWORK ?? 'testnet',
      latestLedger: latest.sequence,
      closedAt: latest.closed_at,
      baseFeeStroops: latest.base_fee_in_stroops,
    })
  } catch (err) {
    res.status(502).json({ error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`stellar-rota-prime backend running on http://localhost:${PORT}`)
})
