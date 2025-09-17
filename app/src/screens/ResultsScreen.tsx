import React from 'react'
import { View, Text, FlatList, StyleSheet } from 'react-native'
import { useSelector } from 'react-redux'
import { RootState } from '../store'
import { CANDIDATES } from '../data/candidates'

export default function ResultsScreen() {
  const result = useSelector((s: RootState) => s.result.result)
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Results</Text>
      <FlatList
        data={CANDIDATES}
        renderItem={({ item, index }) => {
          const count =
            Object.entries(result).find(
              (c) => c[0] === item.id.toString()
            )?.[1] ?? 0
          return (
            <Text style={styles.item}>
              {item.name}: {(count as any).toString()} votes
            </Text>
          )
        }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  item: { fontSize: 16, marginBottom: 10 }
})
