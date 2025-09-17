import React, { useState, useEffect } from 'react'
import {
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useDispatch } from 'react-redux'
import { setNationalId } from '../store/slices/userSlice'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from '../AppNavigator'

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>

const NATIONAL_ID_KEY = '@truevote_nationalId'
export const VOTES_KEY = '@truevote_votes'

export default function LoginScreen({ navigation }: Props) {
  const dispatch = useDispatch()
  const [nationalId, setNationalIdLocal] = useState<string>('')

  useEffect(() => {
    const checkExistingUser = async () => {
      try {
        const savedId = await AsyncStorage.getItem(NATIONAL_ID_KEY)
        const storedVote = await AsyncStorage.getItem(VOTES_KEY)

        if (savedId) {
          dispatch(setNationalId(savedId))
        }

        if (storedVote) {
          // Already voted → go straight to Results
          navigation.replace('Results')
        } else if (savedId) {
          // Has national ID but not voted → go to Voting
          navigation.replace('Voting')
        }
      } catch (err) {
        console.error('Error checking stored data:', err)
      }
    }
    checkExistingUser()
  }, [])

  const handleLogin = async () => {
    const trimmedId = nationalId.trim()
    if (!/^\d+$/.test(trimmedId)) {
      Alert.alert('Invalid ID', 'Please enter a valid numeric national ID.')
      return
    }

    try {
      await AsyncStorage.setItem(NATIONAL_ID_KEY, trimmedId)
      dispatch(setNationalId(trimmedId))
      navigation.replace('Voting')
    } catch (err) {
      console.error('Failed to save national ID:', err)
      Alert.alert('Error', 'Failed to save national ID. Try again.')
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <Text style={styles.title}>Welcome to TrueVote</Text>
      <TextInput
        style={styles.input}
        placeholder='Enter your National ID'
        value={nationalId}
        onChangeText={setNationalIdLocal}
        keyboardType='number-pad'
        maxLength={11}
        autoCapitalize='none'
        autoCorrect={false}
      />
      <Button title='Continue' onPress={handleLogin} />
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#f9f9f9'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center'
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16
  }
})
