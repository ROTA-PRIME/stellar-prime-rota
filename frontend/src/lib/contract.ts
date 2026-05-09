import { Contract, Networks, SorobanRpc, TransactionBuilder, BASE_FEE } from '@stellar/stellar-sdk'

export const NETWORK_PASSPHRASE = Networks.TESTNET
export const RPC_URL = import.meta.env.VITE_RPC_URL ?? 'https://soroban-testnet.stellar.org'
export const CONTRACT_ID = import.meta.env.VITE_CONTRACT_ID ?? ''
export const BACKEND_URL = import.meta.env.VITE_BACKEND_URL ?? 'http://localhost:3000'

export const rpc = new SorobanRpc.Server(RPC_URL)

export function getContract(): Contract {
  if (!CONTRACT_ID) throw new Error('VITE_CONTRACT_ID is not set in .env')
  return new Contract(CONTRACT_ID)
}

export async function buildContractTx(
  publicKey: string,
  method: string,
  ...args: Parameters<Contract['call']>[1][]
) {
  const contract = getContract()
  const account = await rpc.getAccount(publicKey)
  const tx = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(contract.call(method, ...args))
    .setTimeout(30)
    .build()

  const prepared = await rpc.prepareTransaction(tx)
  return prepared.toXDR()
}
