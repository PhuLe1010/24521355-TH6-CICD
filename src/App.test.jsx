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

it('??nh d?u xong r?i m? l?i', async () => {
  const user = userEvent.setup()
  render(<App />)
  await add(user, '??c s?ch')
  const box = screen.getByRole('checkbox', { name: '??c s?ch' })
  await user.click(box)
  expect(screen.getByText('C?n 0 vi?c')).toBeVisible()
  await user.click(box)
  expect(screen.getByText('C?n 1 vi?c')).toBeVisible()
})
