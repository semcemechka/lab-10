import { CalendarDays, Pencil, Trash2, Circle, CheckCircle2 } from 'lucide-react'
import { formatDate, getTaskStatus } from '../utils'

const statusClass = status => ({'В процессе':'in-progress','Выполнено':'done','Не начато':'not-started','Просрочено':'overdue'}[status] || 'not-started')
const tagClass = tag => ({'Учёба':'study','Проект':'project','Личное':'personal','Разработка':'development'}[tag] || 'study')

export default function TaskTable({ tasks, onToggle, onEdit, onDelete }) {
  if (!tasks.length) return <div className="empty-state"><div className="empty-icon"><Circle size={26}/></div><h3>Задачи не найдены</h3><p>Измените параметры поиска или добавьте новую задачу.</p></div>
  return <div className="table-scroll"><table className="task-table">
    <thead><tr><th className="check-col"></th><th>Задача</th><th>Метки</th><th>Дата и время</th><th>Исполнитель</th><th>Статус</th><th>Действия</th></tr></thead>
    <tbody>{tasks.map(task => {
      const status = getTaskStatus(task)
      return <tr key={task.id}>
        <td><button className="check-task" onClick={() => onToggle(task.id)} aria-label="Изменить выполнение">{task.status === 'Выполнено' ? <CheckCircle2 className="checked" size={19}/> : <Circle size={19}/>}</button></td>
        <td><div className={`task-title-wrap ${status === 'Выполнено' ? 'task-finished' : ''}`}><strong>{task.title}</strong><small>{task.description}</small></div></td>
        <td><div className="tag-cell"><span className={`tag ${tagClass(task.tag)}`}>{task.tag}</span>{task.priority === 'Высокий' && <span className="priority high">Высокий</span>}</div></td>
        <td><div className="date-cell"><CalendarDays size={16}/><span>{formatDate(task.date)}, {task.time}</span></div></td>
        <td><div className="assignee"><img src={`${import.meta.env.BASE_URL}avatars/${task.avatar || 'ivan.jpg'}`} onError={e => {e.currentTarget.style.display='none'}} alt=""/><span>{task.assignee}</span></div></td>
        <td><span className={`status ${statusClass(status)}`}>{status}</span></td>
        <td><div className="row-actions"><button onClick={() => onEdit(task)} aria-label="Редактировать"><Pencil size={17}/></button><button className="delete-action" onClick={() => onDelete(task.id)} aria-label="Удалить"><Trash2 size={17}/></button></div></td>
      </tr>
    })}</tbody>
  </table></div>
}
