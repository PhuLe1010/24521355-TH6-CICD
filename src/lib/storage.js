export function loadTasks() {
  const saved = JSON.parse(localStorage.getItem('todos') ?? '[]')
  // Giữ trạng thái của các việc đã lưu trước khi chuyển sang TaskItemData.
  return saved.map(({ done, ...task }) => ({ ...task, is_done: task.is_done ?? done ?? false }))
}

export function saveTasks(tasks) {
  localStorage.setItem('todos', JSON.stringify(tasks))
}
