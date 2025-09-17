// /* global Bare, BareKit */

import RPC from 'bare-rpc'
import fs from 'bare-fs'
import URL from 'bare-url'
import { join } from 'bare-path'
import { RPC_VOTE, RPC_DATA } from '../rpc-commands.mjs'

import Autopass from 'autopass'
import Corestore from 'corestore'
const { IPC } = BareKit

const path = join(URL.fileURLToPath(Bare.argv[0]), 'true-vote-app')
// For a clean start
if (fs.existsSync(path)) {
  fs.rmSync(path, {
    recursive: true,
    force: true
  })
}
fs.mkdirSync(path)
const pair = Autopass.pair(
  new Corestore(path),
  'yryunak4iytino68f8qeiwb9oh3um4jxnh1k6xiok55runpcutawxb4xkcegfr61xgf3g4j8e754gqm1meehwn36mp3rwytzujuz6eq8ho'
)
const pass = await pair.finished()
console.log(`=======READY==========`)
Bare.on('teardown', () => pass.close())

await pass.ready()

const rpc = new RPC(IPC, async (req, error) => {
  try {
    const data = req.data.toString()
    if (req.command === RPC_VOTE) {
      const arr = JSON.parse(data)
      const key = arr[0]
      const value = JSON.stringify(arr)
      const existing = await pass.get(key)
      //prevent double voting
      if (!existing) {
        await pass.add(key, value)
        req.reply('ok')
      } else {
        req.reply('double-vote')
      }
    }
  } catch (e) {
    console.error('Failed to parse RPC_ADD_PASS payload', e)
    req.reply('error')
  }
})

const tally = {}

// Listen to network updates
pass.on('update', async () => {
  Object.keys(tally).forEach((key) => delete tally[key])
  for await (const data of pass.list()) {
    const parsedData = JSON.parse(data.value)
    const candidateId = parsedData[1]
    if (!tally[candidateId]) tally[candidateId] = 0
    tally[candidateId]++
  }

  console.log(tally)
  const req = rpc.request(RPC_DATA)
  req.send(JSON.stringify(tally))
})
