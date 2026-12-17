import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import pg from 'pg'

dotenv.config()
const { Pool } = pg
const app = express()
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'taskflow',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
})
app.use(cors())
app.use(express.json())

const toClient = row => ({
  id: Number(row.id),
  title: row.title,
  description: row.description || '',
  tag: row.tag,
  priority: row.priority,
  date: row.task_date ? new Date(row.task_date).toISOString().slice(0,10) : '',
  time: row.task_time || '12:00',
  assignee: row.assignee || 'Иван П.',
  avatar: row.avatar || 'ivan.jpg',
  status: row.status
})

app.get('/api/health', async (_req, res) => {
  try { await pool.query('SELECT 1'); res.json({ status: 'ok', database: 'connected' }) }
  catch { res.status(500).json({ error: 'Database connection failed' }) }
})

app.get('/api/tasks', async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY task_date NULLS LAST, task_time')
    res.json(result.rows.map(toClient))
  } catch (error) { res.status(500).json({ error: 'Не удалось получить задачи' }) }
})

app.post('/api/tasks', async (req, res) => {
  const t = req.body
  if (!t.title?.trim()) return res.status(400).json({ error: 'Название обязательно' })
  try {
    const result = await pool.query(
      `INSERT INTO tasks(title,description,tag,priority,task_date,task_time,assignee,avatar,status)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [t.title.trim(),t.description || '',t.tag || 'Учёба',t.priority || 'Обычный',t.date || null,t.time || '12:00',t.assignee || 'Иван П.',t.avatar || 'ivan.jpg',t.status || 'Не начато']
    )
    res.status(201).json(toClient(result.rows[0]))
  } catch { res.status(500).json({ error: 'Не удалось создать задачу' }) }
})

app.put('/api/tasks/:id', async (req, res) => {
  const t = req.body
  try {
    const result = await pool.query(
      `UPDATE tasks SET title=$1,description=$2,tag=$3,priority=$4,task_date=$5,task_time=$6,assignee=$7,avatar=$8,status=$9
       WHERE id=$10 RETURNING *`,
      [t.title,t.description || '',t.tag,t.priority,t.date || null,t.time || '12:00',t.assignee,t.avatar,t.status,req.params.id]
    )
    if (!result.rowCount) return res.status(404).json({ error: 'Задача не найдена' })
    res.json(toClient(result.rows[0]))
  } catch { res.status(500).json({ error: 'Не удалось обновить задачу' }) }
})

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM tasks WHERE id=$1', [req.params.id])
    if (!result.rowCount) return res.status(404).json({ error: 'Задача не найдена' })
    res.status(204).end()
  } catch { res.status(500).json({ error: 'Не удалось удалить задачу' }) }
})

const port = Number(process.env.PORT || 4000)
app.listen(port, () => console.log(`TaskFlow API запущен: http://localhost:${port}`))
