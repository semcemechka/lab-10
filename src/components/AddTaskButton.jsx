import { Plus } from 'lucide-react'

export default function AddTaskButton({ onClick }) {
  return <button className="primary-button add-task-button" onClick={onClick}><Plus size={19} /> Добавить задачу</button>
}
