import { useEffect, useState } from 'react'
import { createTask, countRemaining, toggleTask, removeTask, filterTasks } from './lib/todo'
import { loadTasks, saveTasks } from './lib/storage'
import { Icon, TaskList } from './TaskDashboard'
import logo from './oralcheck-mark.svg'

const filters = { all: 'Tất cả', active: 'Chưa xong', done: 'Đã xong' }

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [newTitle, setNewTitle] = useState('')
  const [addError, setAddError] = useState('')
  const [filter, setFilter] = useState('all')
  useEffect(() => saveTasks(tasks), [tasks])

  const remaining = countRemaining(tasks)
  const completed = tasks.length - remaining
  const visible = filterTasks(tasks, filter)

  function handleAddTask(event) {
    event.preventDefault()
    try {
      const task = createTask(newTitle, crypto.randomUUID(), new Date().toISOString())
      setTasks(list => [...list, task])
      setFilter('all')
      setNewTitle('')
      setAddError('')
    } catch (err) {
      setAddError(err.message)
    }
  }

  return (
    <>
      <header>
        <div className="brand">
          <img src={logo} alt="" width="40" height="42" />
          <div><b>AIOralCheck</b><small>Cổng Học tập Sinh viên</small></div>
        </div>
      </header>
      <main>
        <div className="eyebrow"><Icon name="book" /> Công việc cá nhân</div>
        <h1>Danh sách công việc</h1>
        <form onSubmit={handleAddTask}>
          <label htmlFor="new-task-input">Tên công việc</label>
          <div className="entry">
            <input id="new-task-input" type="text" value={newTitle}
              onChange={event => { setNewTitle(event.target.value); if (addError) setAddError('') }}
              placeholder="Ví dụ: Ôn vấn đáp" />
            <button type="submit"><Icon name="plus" />Thêm</button>
          </div>
          {addError && <p role="alert">{addError}</p>}
        </form>
        <div className="tools">
          <nav aria-label="Lọc công việc">
            {Object.entries(filters).map(([key, label]) => (
              <button key={key} aria-pressed={key === filter}
                onClick={() => setFilter(key)}>{label}</button>
            ))}
          </nav>
          <strong role="status">Còn {remaining} việc</strong>
        </div>
        <TaskList tasks={visible} total={tasks.length}
          handleToggleTask={task => setTasks(list => toggleTask(list, task.id))}
          handleDeleteTask={task => setTasks(list => removeTask(list, task.id))} />
        {!!tasks.length && <footer>
          <span>Đã hoàn thành {completed}/{tasks.length} việc</span>
          <progress aria-label="Tiến độ công việc" max={tasks.length} value={completed} />
        </footer>}
      </main>
    </>
  )
}
