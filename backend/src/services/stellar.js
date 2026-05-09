import { Horizon, Networks, SorobanRpc } from '@stellar/stellar-sdk'

const networkPassphrase =
  process.env.NETWORK === 'mainnet' ? Networks.PUBLIC : Networks.TESTNET

const horizonUrl =
  process.env.HORIZON_URL ?? 'https://horizon-testnet.stellar.org'

const rpcUrl =
  process.env.RPC_URL ?? 'https://soroban-testnet.stellar.org'

export const horizon = new Horizon.Server(horizonUrl)
export const sorobanRpc = new SorobanRpc.Server(rpcUrl)
export { networkPassphrase }

export async function getNetworkStatus() {
  const ledgers = await horizon.ledgers().order('desc').limit(1).call()
  const latest = ledgers.records[0]
  return {
    network: process.env.NETWORK ?? 'testnet',
    latestLedger: latest.sequence,
    closedAt: latest.closed_at,
    baseFee: latest.base_fee_in_stroops,
  }
}
