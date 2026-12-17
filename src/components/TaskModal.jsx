import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const empty = { title:'', description:'', tag:'Учёба', priority:'Обычный', date:new Date().toISOString().slice(0,10), time:'12:00', assignee:'Иван П.', avatar:'ivan.jpg', status:'Не начато' }

export default function TaskModal({ open, task, onClose, onSave }) {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  useEffect(() => {
    if (open) { setForm(task ? {...task} : {...empty}); setError('') }
  }, [open, task])
  if (!open) return null
  const change = e => setForm(prev => ({...prev, [e.target.name]: e.target.value}))
  const submit = e => {
    e.preventDefault()
    if (!form.title.trim()) { setError('Введите название задачи'); return }
    onSave({...form, title:form.title.trim()})
  }
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <form className="task-modal" onSubmit={submit}>
      <div className="modal-heading"><div><span className="eyebrow">{task ? 'ИЗМЕНЕНИЕ' : 'НОВАЯ ЗАДАЧА'}</span><h2>{task ? 'Редактировать задачу' : 'Добавить задачу'}</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={20}/></button></div>
      <label className="form-label">Название задачи<input autoFocus name="title" value={form.title} onChange={change} placeholder="Например, подготовить презентацию"/></label>
      <label className="form-label">Описание<textarea name="description" value={form.description} onChange={change} placeholder="Краткое описание задачи"/></label>
      <div className="form-two">
        <label className="form-label">Метка<select name="tag" value={form.tag} onChange={change}><option>Учёба</option><option>Проект</option><option>Личное</option><option>Разработка</option></select></label>
        <label className="form-label">Приоритет<select name="priority" value={form.priority} onChange={change}><option>Низкий</option><option>Обычный</option><option>Высокий</option></select></label>
      </div>
      <div className="form-two">
        <label className="form-label">Дата<input type="date" name="date" value={form.date} onChange={change}/></label>
        <label className="form-label">Время<input type="time" name="time" value={form.time} onChange={change}/></label>
      </div>
      <div className="form-two">
        <label className="form-label">Исполнитель<select name="assignee" value={form.assignee} onChange={e => setForm(p=>({...p,assignee:e.target.value,avatar:{'Иван П.':'ivan.jpg','Анна С.':'anna.jpg','Мария К.':'maria.jpg'}[e.target.value]}))}><option>Иван П.</option><option>Анна С.</option><option>Мария К.</option></select></label>
        <label className="form-label">Статус<select name="status" value={form.status} onChange={change}><option>Не начато</option><option>В процессе</option><option>Выполнено</option><option>Просрочено</option></select></label>
      </div>
      {error && <p className="form-error">{error}</p>}
      <div className="modal-actions"><button type="button" className="secondary-button" onClick={onClose}>Отмена</button><button className="primary-button" type="submit">{task ? 'Сохранить изменения' : 'Создать задачу'}</button></div>
    </form>
  </div>
}
