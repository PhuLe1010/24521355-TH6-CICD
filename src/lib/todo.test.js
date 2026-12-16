import { expect, it } from 'vitest'
import { createTask, countRemaining, toggleTask } from './todo'

it.each(['', '   ', 'a'.repeat(101)])('Từ chối tên không hợp lệ, mẫu %#', title => {
  expect(() => createTask(title)).toThrow(/1 đến 100/)
})

it.each([1, 100])('Chấp nhận %i ký tự sau khi bỏ khoảng trắng', length => {
  const title = 'a'.repeat(length)
  expect(createTask('  ' + title + '  ', 7)).toEqual({ title, id: 7, done: false })
})

it('Chỉ đếm công việc chưa hoàn thành', () => {
  expect(countRemaining([])).toBe(0)
  expect(countRemaining([createTask('Đọc'), {done: true}])).toBe(1)
})

it('??o tr?ng th?i ??ng ID, kh?ng s?a d? li?u ban ??u', () => {
  const original = [createTask('??c', 1), createTask('??c', 2)]
  const result = toggleTask(original, 2)
  expect(result.map(t => t.done)).toEqual([false, true])
  expect(original[1].done).toBe(false)
  expect(toggleTask(result, 2)).toEqual(original)
})
