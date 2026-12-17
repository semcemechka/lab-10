const today = new Date()
const date = (offset = 0) => {
  const d = new Date(today)
  d.setDate(d.getDate() + offset)
  return d.toISOString().slice(0, 10)
}

export const initialTasks = [
  { id: 1, title: 'Подготовить презентацию', description: 'Тема: React компоненты', tag: 'Учёба', priority: 'Высокий', date: date(0), time: '14:00', assignee: 'Иван П.', avatar: 'ivan.jpg', status: 'В процессе' },
  { id: 2, title: 'Изучить React компоненты', description: 'Практическая работа №10', tag: 'Учёба', priority: 'Обычный', date: date(0), time: '12:00', assignee: 'Иван П.', avatar: 'ivan.jpg', status: 'Выполнено' },
  { id: 3, title: 'Практическая работа №10', description: 'Создать собственный компонент', tag: 'Проект', priority: 'Высокий', date: date(1), time: '10:00', assignee: 'Анна С.', avatar: 'anna.jpg', status: 'В процессе' },
  { id: 4, title: 'Прочитать документацию', description: 'React Hooks и useState', tag: 'Личное', priority: 'Низкий', date: date(2), time: '16:30', assignee: 'Иван П.', avatar: 'ivan.jpg', status: 'Не начато' },
  { id: 5, title: 'Подготовиться к экзамену', description: 'Повторить основные темы', tag: 'Учёба', priority: 'Высокий', date: date(-2), time: '11:00', assignee: 'Мария К.', avatar: 'maria.jpg', status: 'Просрочено' },
  { id: 6, title: 'Составить план проекта', description: 'Распределить задачи по этапам', tag: 'Разработка', priority: 'Обычный', date: date(3), time: '13:00', assignee: 'Анна С.', avatar: 'anna.jpg', status: 'Не начато' },
  { id: 7, title: 'Обновить макет интерфейса', description: 'Проверить отступы и цвета', tag: 'Проект', priority: 'Обычный', date: date(4), time: '15:00', assignee: 'Мария К.', avatar: 'maria.jpg', status: 'Выполнено' },
  { id: 8, title: 'Отправить отчёт', description: 'Проверить итоговый документ', tag: 'Учёба', priority: 'Высокий', date: date(-1), time: '17:00', assignee: 'Иван П.', avatar: 'ivan.jpg', status: 'Просрочено' },
  { id: 9, title: 'Посмотреть лекцию', description: 'Тема: управление состоянием', tag: 'Личное', priority: 'Низкий', date: date(5), time: '18:00', assignee: 'Анна С.', avatar: 'anna.jpg', status: 'Не начато' },
  { id: 10, title: 'Проверить адаптивность', description: 'Мобильная версия TaskFlow', tag: 'Разработка', priority: 'Обычный', date: date(1), time: '09:30', assignee: 'Мария К.', avatar: 'maria.jpg', status: 'В процессе' },
  { id: 11, title: 'Подготовить материалы', description: 'Собрать примеры для защиты', tag: 'Учёба', priority: 'Обычный', date: date(6), time: '12:30', assignee: 'Иван П.', avatar: 'ivan.jpg', status: 'Выполнено' },
  { id: 12, title: 'Запланировать неделю', description: 'Распределить личные дела', tag: 'Личное', priority: 'Низкий', date: date(7), time: '19:00', assignee: 'Мария К.', avatar: 'maria.jpg', status: 'Не начато' }
]
