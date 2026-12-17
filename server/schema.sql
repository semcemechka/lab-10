CREATE TABLE IF NOT EXISTS tasks (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(250) NOT NULL,
  description TEXT DEFAULT '',
  tag VARCHAR(80) NOT NULL DEFAULT 'Учёба',
  priority VARCHAR(40) NOT NULL DEFAULT 'Обычный',
  task_date DATE,
  task_time VARCHAR(10) DEFAULT '12:00',
  assignee VARCHAR(100) DEFAULT 'Иван П.',
  avatar VARCHAR(100) DEFAULT 'ivan.jpg',
  status VARCHAR(40) NOT NULL DEFAULT 'Не начато',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tasks_task_date ON tasks(task_date);


-- Демонстрационные записи для первого запуска. Повторно не добавляются.
INSERT INTO tasks (title, description, tag, priority, task_date, task_time, assignee, avatar, status)
SELECT v.title, v.description, v.tag, v.priority, CURRENT_DATE + v.day_offset, v.task_time, v.assignee, v.avatar, v.status
FROM (VALUES
  ('Подготовить презентацию','Тема: React компоненты','Учёба','Высокий',0,'14:00','Иван П.','ivan.jpg','В процессе'),
  ('Изучить React компоненты','Практическая работа №10','Учёба','Обычный',0,'12:00','Иван П.','ivan.jpg','Выполнено'),
  ('Практическая работа №10','Создать собственный компонент','Проект','Высокий',1,'10:00','Анна С.','anna.jpg','В процессе'),
  ('Прочитать документацию','React Hooks и useState','Личное','Низкий',2,'16:30','Иван П.','ivan.jpg','Не начато'),
  ('Подготовиться к экзамену','Повторить основные темы','Учёба','Высокий',-2,'11:00','Мария К.','maria.jpg','Просрочено'),
  ('Составить план проекта','Распределить задачи по этапам','Разработка','Обычный',3,'13:00','Анна С.','anna.jpg','Не начато'),
  ('Обновить макет интерфейса','Проверить отступы и цвета','Проект','Обычный',4,'15:00','Мария К.','maria.jpg','Выполнено'),
  ('Отправить отчёт','Проверить итоговый документ','Учёба','Высокий',-1,'17:00','Иван П.','ivan.jpg','Просрочено'),
  ('Посмотреть лекцию','Тема: управление состоянием','Личное','Низкий',5,'18:00','Анна С.','anna.jpg','Не начато'),
  ('Проверить адаптивность','Мобильная версия TaskFlow','Разработка','Обычный',1,'09:30','Мария К.','maria.jpg','В процессе'),
  ('Подготовить материалы','Собрать примеры для защиты','Учёба','Обычный',6,'12:30','Иван П.','ivan.jpg','Выполнено'),
  ('Запланировать неделю','Распределить личные дела','Личное','Низкий',7,'19:00','Мария К.','maria.jpg','Не начато')
) AS v(title,description,tag,priority,day_offset,task_time,assignee,avatar,status)
WHERE NOT EXISTS (SELECT 1 FROM tasks);
