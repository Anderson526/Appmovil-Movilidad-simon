import React from 'react'
import { View, Text } from 'react-native'
import MapView, { Marker } from 'react-native-maps'

export default function MapViewRN({ vehicles = [] }) {
  const region = vehicles && vehicles.length ? {
    latitude: vehicles[0].latitude || 0,
    longitude: vehicles[0].longitude || 0,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1
  } : { latitude:0, longitude:0, latitudeDelta:1, longitudeDelta:1 }

  return (
    <View style={{flex:1}}>
      {vehicles.length === 0 ? (
        <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
          <Text>No hay vehículos disponibles</Text>
        </View>
      ) : (
        <MapView style={{flex:1}} initialRegion={region}>
          {vehicles.map(v => (
            <Marker
              key={v.id}
              coordinate={{ latitude: Number(v.latitude) || 0, longitude: Number(v.longitude) || 0 }}
              title={v.name}
            />
          ))}
        </MapView>
      )}
    </View>
  )
}
