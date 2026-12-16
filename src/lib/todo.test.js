import { expect, it } from 'vitest'
import { createTask, countRemaining, toggleTask, removeTask, filterTasks } from './todo'

it.each(['', '   ', 'a'.repeat(101)])('Từ chối tên không hợp lệ, mẫu %#', title => {
  expect(() => createTask(title)).toThrow(/1 đến 100/)
})

it.each([1, 100])('Chấp nhận %i ký tự sau khi bỏ khoảng trắng', length => {
  const title = 'a'.repeat(length)
  expect(createTask('  ' + title + '  ', 7)).toEqual({ title, id: 7, is_done: false })
})

it('Chỉ đếm công việc chưa hoàn thành', () => {
  expect(countRemaining([])).toBe(0)
  expect(countRemaining([createTask('Đọc'), {is_done: true}])).toBe(1)
})

it('Đảo trạng thái đúng ID, không sửa dữ liệu ban đầu', () => {
  const original = [createTask('Đọc', 1), createTask('Đọc', 2)]
  const result = toggleTask(original, 2)
  expect(result.map(t => t.is_done)).toEqual([false, true])
  expect(original[1].is_done).toBe(false)
  expect(toggleTask(result, 2)).toEqual(original)
})

it('Xóa đúng một việc khi tên trùng nhau', () => {
  const list = [createTask('Đọc', 1), createTask('Đọc', 2)]
  expect(removeTask(list, 1)).toEqual([list[1]])
  expect(list).toHaveLength(2)
})

it.each([['all', [1, 2]], ['active', [2]], ['done', [1]]])('Lọc theo %s', (key, ids) => {
  const list = toggleTask([createTask('A', 1), createTask('B', 2)], 1)
  expect(filterTasks(list, key).map(task => task.id)).toEqual(ids)
  expect(countRemaining(list)).toBe(1)
})
