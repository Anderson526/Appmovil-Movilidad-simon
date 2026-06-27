import React from 'react'
import { View, Text } from 'react-native'

export default function AlertsPanel({ alerts }) {
  return (
    <View>
      {alerts.map((a,i)=> (
        <View key={i} style={{paddingVertical:8}}>
          <Text style={{fontWeight:'700'}}>{a.title}</Text>
          <Text style={{color:'#666'}}>{a.message}</Text>
        </View>
      ))}
    </View>
  )
}
