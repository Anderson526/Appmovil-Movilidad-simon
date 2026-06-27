import React from 'react'
import { View, Text } from 'react-native'
import { LineChart } from 'react-native-gifted-charts'
import { Dimensions } from 'react-native'

export default function SpeedChart({ history = {} }) {
  const screenWidth = Dimensions.get('window').width / 2 - 24
  const labels = Object.keys(history)
  const dataPoints = labels.map(k => ({ value: Number(history[k].speed || 0), label: k }))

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
        color="#3b82f6"
        startFillColor="#DBEAFE"
        endFillColor="#FFFFFF"
        areaChart
      />
    </View>
  )
}
