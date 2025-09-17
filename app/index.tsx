import React from 'react'
import { TouchableOpacity, Text, DevSettings } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

import { Provider } from 'react-redux'
import { store } from './src/store'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

import AppContainer from './App'

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SafeAreaView
          style={{ flex: 1, backgroundColor: '#f9f9f9', paddingBottom: 50 }}
        >
          <AppContainer />
          <TouchableOpacity
            onPress={() => {
              AsyncStorage.clear()
              DevSettings.reload()
            }}
            activeOpacity={0.8}
            style={{
              position: 'absolute',
              right: 16,
              bottom: 78,
              backgroundColor: '#ef4444',
              borderRadius: 9999,
              paddingHorizontal: 16,
              paddingVertical: 12,
              zIndex: 1000,
              elevation: 6
            }}
          >
            <Text style={{ color: 'white', fontWeight: '600' }}>Clear</Text>
          </TouchableOpacity>
        </SafeAreaView>
      </SafeAreaProvider>
    </Provider>
  )
}
