import React from 'react'

export default function FuelChartWeb({ history }) {
  const labels = Object.keys(history || {})
  return (
    <div style={{padding:8}}>
      {labels.length ? (
        <ul>
          {labels.map((k)=> <li key={k}>{k}: {history[k].fuel ?? 0}%</li>)}
        </ul>
      ) : (
        <div>No hay datos</div>
      )}
    </div>
  )
}
