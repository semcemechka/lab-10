import { ListTodo, CheckCircle2, Clock3, AlertCircle } from 'lucide-react'

export default function StatsCards({ tasks }) {
  const total = tasks.length
  const done = tasks.filter(t => t.status === 'Выполнено').length
  const progress = tasks.filter(t => t.status === 'В процессе').length
  const overdue = tasks.filter(t => t.status === 'Просрочено' || (t.date < new Date().toISOString().slice(0,10) && t.status !== 'Выполнено')).length
  const cards = [
    { label: 'Всего задач', value: total, icon: ListTodo, tone: 'blue', note: 'В вашем списке' },
    { label: 'Выполнено', value: done, icon: CheckCircle2, tone: 'green', note: total ? `${Math.round(done/total*100)}% от всех задач` : 'Пока нет задач' },
    { label: 'В процессе', value: progress, icon: Clock3, tone: 'orange', note: 'Требуют внимания' },
    { label: 'Просрочено', value: overdue, icon: AlertCircle, tone: 'red', note: 'Нужно проверить' }
  ]
  return <div className="stats-grid">{cards.map(({label,value,icon:Icon,tone,note}) => <div className="stat-card" key={label}>
    <div className={`stat-icon ${tone}`}><Icon size={24}/></div><div className="stat-info"><strong>{value}</strong><span>{label}</span><small className={tone}>{note}</small></div>
  </div>)}</div>
}
