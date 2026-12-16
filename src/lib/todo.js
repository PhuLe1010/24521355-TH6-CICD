export function createTask(title, id = 1, created_at) {
  const clean = title.trim()
  if (!clean || [...clean].length > 100) {
    throw new Error('Tên công việc phải dài từ 1 đến 100 ký tự.')
  }
  return { id, title: clean, is_done: false, created_at }
}

export function countRemaining(tasks) {
  return tasks.filter(task => !task.is_done).length
}

export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, is_done: !task.is_done } : task)
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id)
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter(task => !task.is_done)
  if (filter === 'done') return tasks.filter(task => task.is_done)
  return tasks
}
