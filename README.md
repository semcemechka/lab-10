# TaskFlow — практическая работа №10 (React)

Готовое приложение-планировщик задач по варианту 1. Интерфейс построен на React-компонентах, стилизован обычным CSS.

## 1. Что реализовано по методичке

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

## 2. Запуск в VS Code (Windows)

1. Установите Node.js LTS с https://nodejs.org/ (если ещё не установлен).
2. Распакуйте архив `TaskFlow.zip`.
3. Откройте VS Code → **File → Open Folder** → выберите папку `TaskFlow`.
4. Откройте **Terminal → New Terminal**.
5. Выполните команды по очереди:

```bash
npm install
npm run dev
```

6. В терминале появится локальный адрес, обычно `http://localhost:5173/`. Откройте его в браузере.
7. Для проверки production-сборки:

```bash
npm run build
npm run preview
```

## 3. Фотографии исполнителей

Скачайте **3 фотографии людей** (любые подходящие портреты, лучше квадратные JPG или PNG). Создайте папку `public/avatars/` и положите туда файлы со следующими именами:

- `ivan.jpg` — Иван Петров;
- `anna.jpg` — Анна С.;
- `maria.jpg` — Мария К.

Важно: имена и расширения должны совпадать. Если скачали JPG, либо конвертируйте изображения в PNG, либо измените расширения в `src/data/initialTasks.js`, `src/components/TaskModal.jsx` и `src/App.jsx` на `.jpg`.

Если пока не добавили фотографии, приложение продолжит работать: вместо портрета будет пустое место.

## 4. PostgreSQL (необязательно для локальной демонстрации)

В папке `server/` находится готовый Express API и SQL-схема. React не подключается к PostgreSQL напрямую: браузер обращается к API, а сервер работает с базой данных.

### Создание базы

Откройте pgAdmin → Query Tool или psql и выполните содержимое `server/schema.sql`. По умолчанию используется база `taskflow`. Если база ещё не создана, сначала выполните:

```sql
CREATE DATABASE taskflow;
```

Затем подключитесь к `taskflow` и выполните `schema.sql`. Скрипт создаст таблицу и добавит 12 демонстрационных задач, только если таблица пустая.

### Запуск API

Откройте второй терминал:

```bash
cd server
npm install
```

Скопируйте `server/.env.example` в `server/.env` и укажите параметры своего PostgreSQL:

```env
PORT=4000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskflow
DB_USER=postgres
DB_PASSWORD=ВАШ_ПАРОЛЬ
```

Запустите сервер:

```bash
npm run dev
```

В корне проекта создайте файл `.env` (можно скопировать `.env.example`) и оставьте:

```env
VITE_API_URL=http://localhost:4000/api
```

Остановите и заново запустите Vite (`npm run dev`). При доступном API задачи будут загружаться из PostgreSQL и синхронизироваться с ним. Если переменная `VITE_API_URL` не задана, приложение работает автономно через localStorage.

## 5. Публикация на GitHub Pages

GitHub Pages публикует статический frontend. Для демонстрации на Pages используй локальный режим `localStorage` (без `VITE_API_URL`), либо отдельно размести API на хостинге с поддержкой Node.js и PostgreSQL.

1. Создай пустой репозиторий GitHub, например `taskflow`.
2. В терминале из корня проекта выполни:

```bash
git init
git add .
git commit -m "Create TaskFlow React app"
git branch -M main
git remote add origin https://github.com/ТВОЙ_ЛОГИН/taskflow.git
git push -u origin main
```

3. В GitHub открой **Settings → Pages**.
4. В разделе **Build and deployment** выбери **GitHub Actions**.
5. Создай файл `.github/workflows/deploy.yml` (он уже включён в проект).
6. После push открой вкладку **Actions** и дождись успешного завершения workflow.
7. Сайт будет доступен по адресу `https://ТВОЙ_ЛОГИН.github.io/taskflow/`.

## 6. Как демонстрировать преподавателю

1. Покажи структуру `src/components` и объясни, что каждый компонент отвечает за отдельную часть интерфейса.
2. Покажи `App.jsx`: здесь состояние задач, фильтры и передача `props`.
3. Покажи `useState` в `App.jsx` и `useEffect` для сохранения данных.
4. Добавь задачу, заполнив название, описание, метку, приоритет, дату, время и исполнителя.
5. Найди её через поиск, затем отфильтруй по метке и вкладкам.
6. Отметь задачу выполненной — статистика и диаграмма должны измениться.
7. Выбери дату в календаре — список покажет задачи на эту дату.
8. Измени и удали задачу.
9. Обнови страницу и покажи, что данные сохранились.
10. Если настроила PostgreSQL, покажи таблицу `tasks` в pgAdmin и запущенный API.

## 7. Основные файлы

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
