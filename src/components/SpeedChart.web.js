import React from 'react'

export default function SpeedChartWeb({ history }) {
  const labels = Object.keys(history || {})
  return (
    <div style={{padding:8}}>
      {labels.length ? (
        <ul>
          {labels.map((k)=> <li key={k}>{k}: {history[k].speed ?? 0} km/h</li>)}
        </ul>
      ) : (
        <div>No hay datos</div>
      )}
    </div>
  )
}
