import { useEffect, useMemo, useState } from 'react'
import { Bell, ChevronDown, Menu, X, CalendarDays, SlidersHorizontal } from 'lucide-react'
import Sidebar from './components/Sidebar'
import SearchBar from './components/SearchBar'
import TaskTabs from './components/TaskTabs'
import AddTaskButton from './components/AddTaskButton'
import Calendar from './components/Calendar'
import StatsCards from './components/StatsCards'
import ProgressChart from './components/ProgressChart'
import TaskTable from './components/TaskTable'
import TaskModal from './components/TaskModal'
import { initialTasks } from './data/initialTasks'
import { todayISO, getTaskStatus } from './utils'

const API = import.meta.env.VITE_API_URL

function loadLocal() {
  try {
    const saved = localStorage.getItem('taskflow-tasks')
    return saved ? JSON.parse(saved) : initialTasks
  } catch { return initialTasks }
}

export default function App() {
  const [tasks, setTasks] = useState(loadLocal)
  const [search, setSearch] = useState('')
  const [selectedTag, setSelectedTag] = useState('Все метки')
  const [activeTab, setActiveTab] = useState('Все')
  const [activeSection, setActiveSection] = useState('Задачи')
  const [currentMonth, setCurrentMonth] = useState(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  // При наличии VITE_API_URL загружаем задачи из PostgreSQL через Express API.
  useEffect(() => {
    if (!API) return
    fetch(`${API}/tasks`).then(r => {
      if (!r.ok) throw new Error('Не удалось загрузить задачи из API')
      return r.json()
    }).then(data => { if (Array.isArray(data)) setTasks(data) })
      .catch(() => setNotice('Сервер недоступен: используется локальное сохранение'))
  }, [])

  const tags = useMemo(() => [...new Set(tasks.map(t => t.tag))].sort(), [tasks])
  const counts = useMemo(() => ({
    'Все': tasks.length,
    'Сегодня': tasks.filter(t => t.date === todayISO()).length,
    'В процессе': tasks.filter(t => getTaskStatus(t) === 'В процессе').length,
    'Завершенные': tasks.filter(t => t.status === 'Выполнено').length,
    'Просроченные': tasks.filter(t => getTaskStatus(t) === 'Просрочено').length
  }), [tasks])

  const filtered = useMemo(() => tasks.filter(task => {
    const q = search.toLowerCase().trim()
    const matchesSearch = !q || [task.title, task.description, task.tag, task.assignee].some(v => (v || '').toLowerCase().includes(q))
    const matchesTag = selectedTag === 'Все метки' || task.tag === selectedTag
    const status = getTaskStatus(task)
    const matchesTab = activeTab === 'Все' ||
      (activeTab === 'Сегодня' && task.date === todayISO()) ||
      (activeTab === 'В процессе' && status === 'В процессе') ||
      (activeTab === 'Завершенные' && status === 'Выполнено') ||
      (activeTab === 'Просроченные' && status === 'Просрочено')
    const matchesDate = activeSection !== 'Календарь' || !selectedDate || task.date === selectedDate
    const matchesTagPage = activeSection !== 'Метки' || selectedTag === 'Все метки' || task.tag === selectedTag
    return matchesSearch && matchesTag && matchesTab && matchesDate && matchesTagPage
  }).sort((a,b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)), [tasks, search, selectedTag, activeTab, activeSection, selectedDate])

  const persistTask = async (task, method, id) => {
    if (!API) return
    try {
      const response = await fetch(`${API}/tasks${id ? `/${id}` : ''}`, {
        method, headers: {'Content-Type':'application/json'},
        body: method === 'DELETE' ? undefined : JSON.stringify(task)
      })
      if (!response.ok) throw new Error()
    } catch { setNotice('Не удалось синхронизировать с сервером. Данные сохранены в браузере.') }
  }

  const saveTask = task => {
    if (editingTask) {
      setTasks(prev => prev.map(t => t.id === editingTask.id ? {...task, id:editingTask.id} : t))
      persistTask(task, 'PUT', editingTask.id)
      setNotice('Изменения сохранены')
    } else {
      const newTask = {...task, id:Date.now()}
      setTasks(prev => [newTask, ...prev])
      persistTask(newTask, 'POST')
      setNotice('Задача добавлена')
    }
    setModalOpen(false); setEditingTask(null)
  }
  const toggleTask = id => {
    const task = tasks.find(t => t.id === id)
    if (!task) return
    const updated = {...task, status:task.status === 'Выполнено' ? 'Не начато' : 'Выполнено'}
    setTasks(prev => prev.map(t => t.id === id ? updated : t))
    persistTask(updated, 'PUT', id)
  }
  const deleteTask = id => {
    if (!window.confirm('Удалить эту задачу?')) return
    setTasks(prev => prev.filter(t => t.id !== id)); persistTask(null, 'DELETE', id)
    setNotice('Задача удалена')
  }
  const openEdit = task => { setEditingTask(task); setModalOpen(true) }
  const openCreate = () => { setEditingTask(null); setModalOpen(true) }
  const nav = section => { setActiveSection(section); setMobileMenu(false); if (section !== 'Календарь') setSelectedDate('') }

  return <div className="app-shell">
    {mobileMenu && <div className="mobile-scrim" onClick={() => setMobileMenu(false)} />}
    <div className={`sidebar-wrap ${mobileMenu ? 'mobile-open' : ''}`}><Sidebar activeSection={activeSection} onNavigate={nav}/></div>
    <main className="main-area">
      <header className="topbar">
        <button className="mobile-menu-button" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X/> : <Menu/>}</button>
        <SearchBar search={search} onSearchChange={setSearch} selectedTag={selectedTag} onTagChange={setSelectedTag} tags={tags}/>
        <div className="topbar-actions"><button className="notification-button" title="Уведомления"><Bell size={20}/><i/></button><button className="profile-button"><img src={`${import.meta.env.BASE_URL}avatars/ivan.jpg`} onError={e=>e.currentTarget.style.display='none'} alt=""/><span><b>Иван Петров</b><small>Студент</small></span><ChevronDown size={16}/></button></div>
      </header>

      <div className="page-content">
        {notice && <button className="notice" onClick={() => setNotice('')}>{notice}<X size={14}/></button>}
        <div className="page-title-row"><div><span className="eyebrow">ВАШ ПРОДУКТИВНЫЙ ПРОСТРАНСТВО</span><h1>{activeSection === 'Задачи' ? 'Мои задачи' : activeSection}</h1><p>Планируйте, выполняйте и достигайте большего каждый день.</p></div><AddTaskButton onClick={openCreate}/></div>

        <StatsCards tasks={tasks}/>
        <div className="workspace-grid">
          <section className="task-section">
            <div className="section-topline"><div><h2>{activeSection === 'Календарь' ? 'Задачи на выбранную дату' : 'Список задач'}</h2><span className="muted-caption">Управляйте своими делами в одном месте</span></div><button className="sort-button" onClick={() => setTasks(prev => [...prev].reverse())}><SlidersHorizontal size={15}/> По дате <ChevronDown size={14}/></button></div>
            <TaskTabs activeTab={activeTab} onTabChange={setActiveTab} counts={counts}/>
            <div className="table-panel"><TaskTable tasks={filtered} onToggle={toggleTask} onEdit={openEdit} onDelete={deleteTask}/></div>
            <div className="table-footer"><span>Показано <b>{filtered.length}</b> из <b>{tasks.length}</b> задач</span><button onClick={() => {setSearch('');setSelectedTag('Все метки');setActiveTab('Все');setSelectedDate('')}}>Сбросить фильтры</button></div>
          </section>
          <aside className="right-column">
            <Calendar currentMonth={currentMonth} onMonthChange={setCurrentMonth} selectedDate={selectedDate} onDateSelect={d => {setSelectedDate(d);setActiveSection('Календарь')}} tasks={tasks}/>
            <ProgressChart tasks={tasks}/>
            <div className="tip-card"><div className="tip-icon">✦</div><div><b>Маленький шаг — большой результат</b><p>Отмечайте выполненные задачи, чтобы видеть свой прогресс.</p></div></div>
          </aside>
        </div>

        <section className="components-guide"><div className="guide-heading"><div><span className="eyebrow">АРХИТЕКТУРА ПРИЛОЖЕНИЯ</span><h2>Основные React-компоненты</h2></div><span className="guide-count">5 ключевых компонентов</span></div>
          <div className="component-cards">
            {[['01','Sidebar.jsx','Боковое навигационное меню'],['02','SearchBar.jsx','Поиск и фильтрация задач'],['03','TaskTabs.jsx','Переключение категорий задач'],['04','AddTaskButton.jsx','Открытие формы новой задачи'],['05','Calendar.jsx','Выбор даты и просмотр задач']].map(([n,title,desc])=><div className="component-card" key={n}><span>{n}</span><b>{title}</b><p>{desc}</p></div>)}
          </div>
        </section>
      </div>
      <footer className="app-footer">TaskFlow <span>·</span> Практическая работа №10 <span>·</span> React + Vite</footer>
    </main>
    <TaskModal open={modalOpen} task={editingTask} onClose={() => {setModalOpen(false);setEditingTask(null)}} onSave={saveTask}/>
  </div>
}
