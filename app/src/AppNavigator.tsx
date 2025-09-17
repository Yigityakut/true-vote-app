import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import LoginScreen from './screens/LoginScreen'
import VotingScreen from './screens/VotingScreen'
import ResultsScreen from './screens/ResultsScreen'

export type RootStackParamList = {
  Login: undefined
  Voting: undefined
  Results: undefined
}

const Stack = createNativeStackNavigator<RootStackParamList>()

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName='Login'>
      <Stack.Screen name='Login' component={LoginScreen} />
      <Stack.Screen name='Voting' component={VotingScreen} />
      <Stack.Screen name='Results' component={ResultsScreen} />
    </Stack.Navigator>
  )
}
