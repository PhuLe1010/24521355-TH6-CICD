import { expect, it } from 'vitest'
import { createTask, countRemaining } from './todo'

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
