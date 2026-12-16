// Chuyển phần Công việc cá nhân từ AI-Oral/src/components/TaskDashboard.tsx sang React.
const iconPaths = {
  plus: 'M12 5v14 M5 12h14',
  trash: 'M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6 M10 11v5 M14 11v5',
  clipboard: 'M9 4h6 M9 2h6v4H9z M5 4H4v18h16V4h-1 M8 11h8 M8 15h8',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',
}

export function Icon({ name }) {
  return (
    <svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" viewBox="0 0 24 24">
      <path d={iconPaths[name]} />
    </svg>
  );
}

export function TaskList({ tasks, total, handleToggleTask, handleDeleteTask }) {
  if (!tasks.length) {
    return (
      <div className="empty">
        <Icon name="clipboard" />
        <h2>{total ? 'Không có việc nào trong mục này' : 'Bạn chưa có công việc cá nhân nào'}</h2>
        {!total && <p>Thử thêm “Ôn câu hỏi vấn đáp” để bắt đầu.</p>}
      </div>
    )
  }

  return (
    <ul>
      {tasks.map(task => {
        const createdAt = task.created_at ? new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium' }).format(new Date(task.created_at)) : '';
        return (
          <li key={task.id} data-testid="task-item">
            <input type="checkbox" id={'task-' + task.id} checked={task.is_done}
              onChange={() => handleToggleTask(task)} />
            <div className="details">
              <label htmlFor={'task-' + task.id}>{task.title}</label>
              <div className="meta">
                <span>{task.is_done ? 'Đã hoàn thành' : 'Chưa hoàn thành'}</span>
                {createdAt && <span>Tạo ngày {createdAt}</span>}
              </div>
            </div>
            <button type="button" onClick={() => handleDeleteTask(task)}>
              <Icon name="trash" />Xóa
            </button>
          </li>
        )
      })}
    </ul>
  )
}
