import { useEffect, useState } from 'react'
import { createTask, countRemaining, toggleTask, removeTask, filterTasks } from './lib/todo'
import { loadTasks, saveTasks } from './lib/storage'

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  useEffect(() => saveTasks(tasks), [tasks])

  const [filter, setFilter] = useState('all')
  const visible = filterTasks(tasks, filter)
  const filters = { all: 'Tất cả', active: 'Chưa xong', done: 'Đã xong' }

  function add(event) {
    event.preventDefault()
    try {
      const task = createTask(title, crypto.randomUUID())
      setTasks(list => [...list, task])
      setTitle('')
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main>
      <header><span className="mark" aria-hidden="true">✓</span> SỔ TAY CÁ NHÂN</header>
      <h1>Danh sách công việc</h1>
      <form onSubmit={add}>
        <label htmlFor="task">Tên công việc</label>
        <div className="entry">
          <input id="task" value={title} placeholder="Ví dụ: Nộp báo cáo"
            onChange={e => { setTitle(e.target.value); setError('') }} />
          <button type="submit">Thêm</button>
        </div>
        {error && <p role="alert">{error}</p>}
      </form>
      <div className="tools">
        <strong role="status">Còn {countRemaining(tasks)} việc</strong>
        <nav aria-label="Lọc công việc">
          {Object.entries(filters).map(([key, label]) => (
            <button key={key} aria-pressed={key === filter}
              onClick={() => setFilter(key)}>{label}</button>
          ))}
        </nav>
      </div>
      <ul>
        {visible.map(task => (
          <li key={task.id}>
            <label>
              <input type="checkbox" checked={task.done}
                onChange={() => setTasks(list => toggleTask(list, task.id))} />
              <span>{task.title}</span>
            </label>
            <button onClick={() => setTasks(list => removeTask(list, task.id))}>Xóa</button>
          </li>
        ))}
      </ul>
      {!!tasks.length && !visible.length && <p className="empty">Không có việc nào trong mục này.</p> 
      {!tasks.length && <p className="empty">Thêm công việc đầu tiên để bắt đầu.</p>}
    </main>
  )
}
