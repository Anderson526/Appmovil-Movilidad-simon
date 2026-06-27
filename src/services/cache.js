import AsyncStorage from '@react-native-async-storage/async-storage'

export async function cacheSet(key, value) {
  try { await AsyncStorage.setItem('cache_'+key, JSON.stringify(value)) } catch(e){}
}

export async function cacheGet(key) {
  try { const raw = await AsyncStorage.getItem('cache_'+key); return raw ? JSON.parse(raw) : null } catch(e){ return null }
}
