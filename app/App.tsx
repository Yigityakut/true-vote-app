import React, { useEffect } from 'react'
import { Worklet } from 'react-native-bare-kit'
import bundle from './app.bundle.mjs'
import { setRPC } from './src/services/peerClient'
import { useDispatch } from 'react-redux'
import AppNavigator from './src/AppNavigator'

import { documentDirectory } from 'expo-file-system'
import RPC from 'bare-rpc'
import { RPC_DATA } from '@/rpc-commands.mjs'
import b4a from 'b4a'
import { setResult } from './src/store/slices/resultSlice'
import { Alert } from 'react-native'

export default function AppContainer() {
  const dispatch = useDispatch()
  useEffect(() => {
    const worklet = new Worklet()
    const args = [String(documentDirectory)]
    worklet.start('/app.bundle', bundle, args)
    const { IPC } = worklet
    const rpc = new RPC(IPC, (req) => {
      if (req.command === RPC_DATA) {
        const data = b4a.toString(req.data)
        const parsedData = JSON.parse(data) // Assuming data is a JSON string
        dispatch(setResult(parsedData))
      }
    })
    setRPC(rpc)
  }, [])

  return <AppNavigator />
}
