import RPC from 'bare-rpc'

// Holds the singleton RPC instance
let rpc: RPC | null = null

export const setRPC = (_rpc: RPC) => {
  rpc = _rpc
}

export const getRPC = () => {
  if (!rpc) throw new Error('Peer RPC not initialized yet')
  return rpc
}
