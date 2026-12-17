import { useMemo } from 'react'

const palette = { 'Учёба': '#1685e8', 'Проект': '#13b981', 'Личное': '#8248e8', 'Разработка': '#f59e0b' }

export default function ProgressChart({ tasks }) {
  const data = useMemo(() => {
    const names = ['Учёба', 'Проект', 'Личное', 'Разработка']
    return names.map(name => ({ name, count: tasks.filter(t => t.tag === name && t.status === 'Выполнено').length, total: tasks.filter(t => t.tag === name).length }))
  }, [tasks])
  const total = tasks.length
  const done = tasks.filter(t => t.status === 'Выполнено').length
  const percent = total ? Math.round(done / total * 100) : 0
  let cursor = 0
  const gradient = data.map(d => {
    const value = total ? d.total / total * 100 : 0
    const segment = `${palette[d.name]} ${cursor}% ${cursor + value}%`
    cursor += value
    return segment
  }).join(', ')
  return <section className="panel progress-panel">
    <div className="panel-heading"><h3>Прогресс по меткам</h3></div>
    <div className="chart-content">
      <div className="donut" style={{ background: `conic-gradient(${gradient || '#e9eef5 0% 100%'})` }}>
        <div className="donut-hole"><strong>{percent}%</strong><span>Выполнено</span></div>
      </div>
      <div className="chart-legend">{data.map(d => <div key={d.name}><i style={{background:palette[d.name]}}/><span>{d.name}</span><b>{d.total}</b></div>)}</div>
    </div>
  </section>
}
