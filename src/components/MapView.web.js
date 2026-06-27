import React from 'react'

export default function MapViewWeb({ vehicles }) {
  const center = vehicles && vehicles.length ? `${vehicles[0].latitude},${vehicles[0].longitude}` : '0,0'
  return (
    <div style={{width: '100%', height: 300, background: '#eef'}}>
      <div style={{padding:12}}>Map preview (web)</div>
      <div style={{fontSize:12, color:'#444', padding:8}}>Center: {center}</div>
      <div style={{padding:8}}>Markers: {vehicles ? vehicles.length : 0}</div>
    </div>
  )
}
