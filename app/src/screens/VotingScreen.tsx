import React, { useState } from 'react'
import {
  View,
  Text,
  Button,
  StyleSheet,
  FlatList,
  Alert,
  ActivityIndicator
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../AppNavigator'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RPC_VOTE } from '../../../rpc-commands.mjs'
import { getRPC } from '../services/peerClient'
import { useSelector } from 'react-redux'
import { RootState } from '../store'
import { CANDIDATES } from '../data/candidates'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { VOTES_KEY } from './LoginScreen'
import b4a from 'b4a'

type VotingScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Voting'
>

export default function VotingScreen() {
  const navigation = useNavigation<VotingScreenNavigationProp>()
  const nationalId = useSelector((s: RootState) => s.user.nationalId)
  const [selectedCandidateId, setSelectedCandidateId] = useState<number | null>(
    null
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleVote = async () => {
    if (!selectedCandidateId) {
      Alert.alert('Select a candidate before voting')
      return
    }
    if (!nationalId) {
      Alert.alert('Missing ID', 'Please login or enter your national ID first')
      return
    }

    setIsSubmitting(true)
    try {
      const rpc = getRPC()
      const vote = JSON.stringify([nationalId, selectedCandidateId, Date.now()])
      const req = rpc.request(RPC_VOTE)
      req.send(vote)
      const replyBuffer = await req.reply()
      const replyResult = b4a.toString(replyBuffer as Buffer)
      if (replyResult === 'double-vote') {
        Alert.alert('You have already voted.')
      }
      await AsyncStorage.setItem(VOTES_KEY, '1')
      navigation.replace('Results')
    } catch (error) {
      Alert.alert('Error', 'Failed to submit vote. Please try again.')
      console.error('Vote submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Cast Your Vote</Text>
      <FlatList
        data={CANDIDATES}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.optionContainer}>
            <Text style={styles.optionText}>{item.name}</Text>
            <Button
              title={selectedCandidateId === item.id ? 'Selected' : 'Select'}
              onPress={() => setSelectedCandidateId(item.id)}
              color={selectedCandidateId === item.id ? '#888' : '#4caf50'}
              disabled={isSubmitting}
            />
          </View>
        )}
      />
      <Button
        title={isSubmitting ? 'Submitting...' : 'Submit Vote'}
        onPress={handleVote}
        disabled={!selectedCandidateId || isSubmitting}
        color='#2196f3'
      />
      {isSubmitting && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size='large' color='#2196f3' />
          <Text style={styles.loadingText}>Submitting your vote...</Text>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f9f9f9'
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  optionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc'
  },
  optionText: {
    fontSize: 18
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666'
  }
})
