import { CheckSquare, CalendarDays, ChartNoAxesColumnIncreasing, Tag, Settings, Check } from 'lucide-react'

const items = [
  { id: 'Задачи', icon: CheckSquare },
  { id: 'Календарь', icon: CalendarDays },
  { id: 'Статистика', icon: ChartNoAxesColumnIncreasing },
  { id: 'Метки', icon: Tag },
  { id: 'Настройки', icon: Settings }
]

export default function Sidebar({ activeSection, onNavigate }) {
  return <aside className="sidebar">
    <div className="brand">
      <div className="brand-mark"><Check size={27} strokeWidth={3} /></div>
      <div><div className="brand-name">TaskFlow</div><div className="brand-subtitle">Планировщик задач</div></div>
    </div>
    <nav className="side-nav">
      {items.map(({ id, icon: Icon }) => <button key={id} className={`nav-item ${activeSection === id ? 'active' : ''}`} onClick={() => onNavigate(id)}>
        <Icon size={20} /><span>{id}</span>
      </button>)}
    </nav>
    <div className="sidebar-bottom"><span className="online-dot" /> Ваш рабочий день под контролем</div>
  </aside>
}
