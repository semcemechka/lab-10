export const todayISO = () => new Date().toISOString().slice(0, 10)

export function formatDate(value) {
  if (!value) return 'Без даты'
  const d = new Date(`${value}T00:00:00`)
  const today = todayISO()
  if (value === today) return 'Сегодня'
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  if (value === tomorrow.toISOString().slice(0, 10)) return 'Завтра'
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function monthLabel(date) {
  return date.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })
}

export function getTaskStatus(task) {
  if (task.status === 'Выполнено') return 'Выполнено'
  if (task.date && task.date < todayISO()) return 'Просрочено'
  return task.status
}
