import React, { useContext, useState } from 'react'
import { View, Text, TextInput, Button, StyleSheet } from 'react-native'
import { AuthContext } from '../context/AuthContext'

export default function Register({ navigation }) {
  const { register } = useContext(AuthContext)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState(null)

  const doRegister = async () => {
    try {
      const res = await register(username, password, fullName)
      if (res.token) navigation.replace('Dashboard')
      else setError(res.error || 'Error')
    } catch(e) { setError(e.message || 'Error') }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrarse</Text>
      {error && <Text style={styles.error}>{error}</Text>}
      <TextInput placeholder="Nombre completo" value={fullName} onChangeText={setFullName} style={styles.input} />
      <TextInput placeholder="Usuario" value={username} onChangeText={setUsername} style={styles.input} />
      <TextInput placeholder="Contraseña" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <Button title="Crear cuenta" onPress={doRegister} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:16 },
  title: { fontSize:20, marginBottom:12, textAlign:'center' },
  input: { borderWidth:1, borderColor:'#ccc', padding:8, marginBottom:8, borderRadius:6 },
  error: { color:'red', marginBottom:8 }
})
