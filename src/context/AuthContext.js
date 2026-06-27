import React, { createContext, useEffect, useState } from 'react'
import * as authService from '../services/authService'
import AsyncStorage from '@react-native-async-storage/async-storage'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  useEffect(() => {
    ;(async ()=>{
      const raw = await AsyncStorage.getItem('fm_user')
      if (raw) setUser(JSON.parse(raw))
    })()
  }, [])

  useEffect(() => {
    ;(async ()=>{
      if (user) {
        await AsyncStorage.setItem('fm_user', JSON.stringify(user))
      } else {
        await AsyncStorage.removeItem('fm_user')
        await AsyncStorage.removeItem('fm_token')
      }
    })()
  }, [user])

  const login = async (username, password) => {
    const res = await authService.login(username, password)
    if (res.token) {
      await AsyncStorage.setItem('fm_token', res.token)
      setUser(res.user)
    }
    return res
  }

  const register = async (username, password, full_name) => {
    const res = await authService.register(username, password, full_name)
    if (res.token) {
      await AsyncStorage.setItem('fm_token', res.token)
      setUser(res.user)
    }
    return res
  }

  const logout = async () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin: user?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  )
}
