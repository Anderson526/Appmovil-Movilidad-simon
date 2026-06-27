import React from 'react'
import { View, Text } from 'react-native'
import { LineChart } from 'react-native-gifted-charts'
import { Dimensions } from 'react-native'

export default function FuelChart({ history = {} }) {
  const screenWidth = Dimensions.get('window').width / 2 - 24
  const labels = Object.keys(history)
  const dataPoints = labels.map(k => ({ value: Number(history[k].fuel || 0), label: k }))

  if (!labels.length) return <Text>No hay datos</Text>

  return (
    <View style={{padding:4}}>
      <LineChart
        data={dataPoints}
        width={screenWidth}
        height={160}
        spacing={20}
        initialSpacing={10}
        hideDataPoints={false}
        color="#10b981"
        startFillColor="#D1FAE5"
        endFillColor="#FFFFFF"
        areaChart
      />
    </View>
  )
}
