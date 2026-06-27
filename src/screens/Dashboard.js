import React, { useContext, useEffect, useState } from 'react'
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native'
import { AuthContext } from '../context/AuthContext'
import { getStats, getHistory, getAlerts } from '../services/authService'
import MapViewRN from '../components/MapView'
import SpeedChart from '../components/SpeedChart'
import FuelChart from '../components/FuelChart'
import AlertsPanel from '../components/AlertsPanel'
import { cacheSet, cacheGet } from '../services/cache'

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext)
  const [stats, setStats] = useState([])
  const [history, setHistory] = useState({})
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    getStats().then((res) => { setStats(res.stats || []); setLoading(false) }).catch(()=>setLoading(false))

    getHistory().then(res => { setHistory(res.history || {}); cacheSet('history', res.history || {}) }).catch(async () => {
      const fromLocal = await cacheGet('history')
      if (fromLocal) setHistory(fromLocal)
    })

    getAlerts().then(res => { setAlerts(res.alerts || []); cacheSet('alerts', res.alerts || {}) }).catch(async () => {
      const fromLocal = await cacheGet('alerts')
      if (fromLocal) setAlerts(fromLocal)
    })
  }, [])

  const vehicles = stats.map(s => ({ id: s.device_id, name: s.device_name || s.device_id, latitude: s.latitude, longitude: s.longitude, speed: s.speed, fuel: s.fuel_level }))

  return (
    <ScrollView style={styles.container} contentContainerStyle={{padding:12}}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.user}>{user?.role === 'admin' ? user.full_name : user.username}</Text>
        <Button title="Cerrar sesión" onPress={logout} />
      </View>

      {loading && <Text>Cargando estadísticas...</Text>}

      <View style={styles.mapCard}>
        <MapViewRN vehicles={vehicles} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Estadísticas recientes</Text>
        {stats.map((s,i)=> (
          <View key={i} style={styles.statItem}>
            <Text style={{fontWeight:'bold'}}>{s.device_name || s.device_id}</Text>
            <Text style={{color:'#666'}}>ID: {s.device_id}</Text>
            <Text>Fuel: {s.fuel_level}% - Vel: {s.speed} km/h</Text>
            <Text style={{color:'#666'}}>{s.timestamp}</Text>
          </View>
        ))}
      </View>

      {user?.role === 'admin' && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Alertas predictivas (solo admin)</Text>
          <AlertsPanel alerts={alerts} isAdmin={true} />
        </View>
      )}

      <View style={styles.row}>
        <View style={styles.col}><Text style={styles.cardTitle}>Velocidad (histórico)</Text><SpeedChart history={history} /></View>
        <View style={styles.col}><Text style={styles.cardTitle}>Combustible (histórico)</Text><FuelChart history={history} /></View>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container:{flex:1},
  header:{marginBottom:12},
  title:{fontSize:20,fontWeight:'700'},
  user:{color:'#666',marginBottom:8},
  mapCard:{height:300, marginBottom:12},
  card:{backgroundColor:'#fff', padding:12, borderRadius:8, marginBottom:12},
  cardTitle:{fontWeight:'700', marginBottom:8},
  statItem:{paddingVertical:8, borderBottomWidth:1, borderBottomColor:'#eee'},
  row:{flexDirection:'row', gap:12},
  col:{flex:1}
})
