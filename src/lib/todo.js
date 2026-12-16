export function createTask(title, id = 1) {
  const clean = title.trim()
  if (!clean || [...clean].length > 100) {
    throw new Error('Tên công việc phải dài từ 1 đến 100 ký tự.')
  }
  return { id, title: clean, done: false }
}

export function countRemaining(tasks) {
  return tasks.filter(task => !task.done).length
}
