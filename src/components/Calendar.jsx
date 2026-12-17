import { useMemo } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { monthLabel } from '../utils'

export default function Calendar({ currentMonth, onMonthChange, selectedDate, onDateSelect, tasks }) {
  const days = useMemo(() => {
    const year = currentMonth.getFullYear(), month = currentMonth.getMonth()
    const first = new Date(year, month, 1)
    const offset = (first.getDay() + 6) % 7
    const start = new Date(year, month, 1 - offset)
    return Array.from({ length: 35 }, (_, i) => {
      const d = new Date(start); d.setDate(start.getDate() + i)
      return { date: d, iso: `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`, inMonth: d.getMonth() === month }
    })
  }, [currentMonth])
  const taskDates = new Set(tasks.map(t => t.date))
  const move = amount => onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + amount, 1))
  return <section className="panel calendar-panel">
    <div className="panel-heading"><h3>Календарь</h3><div className="calendar-arrows">
      <button aria-label="Предыдущий месяц" onClick={() => move(-1)}><ChevronLeft size={18}/></button>
      <strong>{monthLabel(currentMonth)}</strong>
      <button aria-label="Следующий месяц" onClick={() => move(1)}><ChevronRight size={18}/></button>
    </div></div>
    <div className="calendar-grid weekday-row">{['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d => <span key={d}>{d}</span>)}</div>
    <div className="calendar-grid">{days.map(({ date, iso, inMonth }) => <button key={iso} onClick={() => onDateSelect(iso)} className={`calendar-day ${!inMonth ? 'muted' : ''} ${selectedDate === iso ? 'chosen' : ''}`}>
      {date.getDate()}{taskDates.has(iso) && <i />}
    </button>)}</div>
    <div className="calendar-foot"><span className="legend-dot"/> Есть задачи <span className="legend-selected"/> Выбранная дата</div>
  </section>
}
