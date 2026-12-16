import { afterEach, beforeEach, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

beforeEach(() => localStorage.clear())
afterEach(cleanup)

async function add(user, title) {
  await user.type(screen.getByLabelText('Tên công việc'), title)
  await user.click(screen.getByRole('button', {name: 'Thêm'}))
}

it('Thêm việc, xóa nội dung ô nhập và cập nhật bộ đếm', async () => {
  render(<App />)
  await add(userEvent.setup(), '  Nộp bài  ')
  expect(screen.getByText('Nộp bài')).toBeVisible()
  expect(screen.getByText('Còn 1 việc')).toBeVisible()
  expect(screen.getByLabelText('Tên công việc')).toHaveValue('')
})

it.each(['   ', 'x'.repeat(101)])('Báo lỗi và giữ danh sách rỗng, mẫu %#', async title => {
  render(<App />)
  await add(userEvent.setup(), title)
  expect(screen.getByRole('alert')).toHaveTextContent('1 đến 100')
  expect(screen.queryByRole('listitem')).toBeNull()
  expect(localStorage.getItem('todos')).toBe('[]')
})

it('Đánh dấu xong rồi mở lại', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Đọc sách')
  const box = screen.getByRole('checkbox', { name: 'Đọc sách' })
  await user.click(box)
  expect(screen.getByText('Còn 0 việc')).toBeVisible()
  await user.click(box)
  expect(screen.getByText('Còn 1 việc')).toBeVisible()
})

it('Xóa việc khỏi màn hình và bộ nhớ', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Ôn tập')
  await user.click(screen.getByRole('button', {name: 'Xóa'}))
  expect(screen.queryByText('Ôn tập')).toBeNull()
  expect(localStorage.getItem('todos')).toBe('[]')
})

it('Bộ đếm vẫn tính trên toàn danh sách khi lọc', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, 'Đọc sách')
  await add(user, 'Ôn thi')
  await user.click(screen.getByLabelText('Đọc sách'))
  await user.click(screen.getByText('Đã xong'))
  expect(screen.queryByText('Ôn thi')).toBeNull()
  expect(screen.getByText('Còn 1 việc')).toBeVisible()
})

it('Giữ việc cũ và hiển thị trạng thái theo mẫu AI OralCheck', () => {
  localStorage.setItem('todos', JSON.stringify([{ id: 'old', title: 'Ôn vấn đáp', done: true }]))
  render(<App />)
  expect(screen.getByRole('checkbox', {name:'Ôn vấn đáp'})).toBeChecked()
  expect(screen.getByText('Đã hoàn thành')).toBeVisible()
  expect(screen.getByText('Còn 0 việc')).toBeVisible()
})
