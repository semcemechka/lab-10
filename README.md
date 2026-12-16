# TaskFlow — практическая работа №10 (React)

Готовое приложение-планировщик задач по варианту 1. Интерфейс построен на React-компонентах, стилизован обычным CSS.

Что реализовано по методичке

- Функциональные React-компоненты и разделение по файлам.
- `props`: родительский `App` передаёт данные и обработчики в `Sidebar`, `SearchBar`, `TaskTabs`, `Calendar`, `TaskTable`, `StatsCards`, `ProgressChart`, `TaskModal`.
- `useState`: хранение задач, поиска, фильтра, активной вкладки, месяца календаря, выбранной даты, модального окна.
- `useEffect`: сохранение задач в `localStorage`, загрузка задач с API при наличии `VITE_API_URL`, синхронизация формы редактирования.
- События: `onClick`, `onChange`, `onSubmit`.
- Условный рендеринг: пустое состояние списка, модальное окно, уведомления.
- Списочный рендеринг: `map()` с уникальным `key`.
- CSS-состояния hover, active, focus, disabled-подобные визуальные состояния.
- CRUD: создание, чтение, изменение и удаление задач.
- Поиск, фильтрация по меткам и статусам, календарь.

 Основные файлы

- `src/App.jsx` — корневой компонент и состояние приложения.
- `src/components/Sidebar.jsx` — боковое меню.
- `src/components/SearchBar.jsx` — поиск и фильтр меток.
- `src/components/TaskTabs.jsx` — вкладки статусов.
- `src/components/AddTaskButton.jsx` — кнопка добавления.
- `src/components/Calendar.jsx` — календарь.
- `src/components/TaskTable.jsx` — таблица задач.
- `src/components/TaskModal.jsx` — форма создания и редактирования.
- `src/components/StatsCards.jsx` — статистические карточки.
- `src/components/ProgressChart.jsx` — диаграмма.
- `src/styles.css` — оформление.
