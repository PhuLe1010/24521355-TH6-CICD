import { test, expect } from '@playwright/test'

test.beforeEach(async ({page}) => { await page.goto('/') })

async function add(page, title) {
  await page.getByLabel('Tên công việc').fill(title)
  await page.getByRole('button', {name:'Thêm'}).click()
}

test('Tải lại vẫn còn công việc đã thêm', async ({page}) => {
  await add(page, 'Nộp báo cáo')
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
})

test('Từ chối 101 ký tự, cho phép sửa thành 100', async ({page}) => {
  await add(page, 'x'.repeat(101))
  await expect(page.getByRole('alert')).toBeVisible()
  await add(page, 'x'.repeat(100))
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.getByRole('listitem')).toHaveCount(1)
})

test('Giữ trạng thái hoàn thành sau khi tải lại', async ({page}) => {
  await add(page, 'Đọc đề')
  const box = page.getByRole('checkbox', {name:'Đọc đề'})
  await box.check()
  await expect(page.getByText('Còn 0 việc')).toBeVisible()
  await page.reload()
  await expect(box).toBeChecked()
})

test('Xóa việc rồi tải lại', async ({page}) => {
  await add(page, 'Bản nháp')
  await page.getByRole('button', {name:'Xóa'}).click()
  await expect(page.getByRole('listitem')).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('listitem')).toHaveCount(0)
})

test('Thêm, hoàn thành rồi chuyển giữa cả ba bộ lọc', async ({page}) => {
  await add(page, 'Đọc đề')
  await add(page, 'Nộp bài')
  const read = page.getByRole('checkbox', {name:'Đọc đề'})
  const submit = page.getByRole('checkbox', {name:'Nộp bài'})
  await read.check()
  await page.getByRole('button', {name:'Chưa xong'}).click()
  await expect(read).toHaveCount(0)
  await expect(submit).not.toBeChecked()
  await page.getByRole('button', {name:'Đã xong'}).click()
  await expect(read).toBeChecked()
  await expect(submit).toHaveCount(0)
  await page.getByRole('button', {name:'Tất cả'}).click()
  await expect(page.getByRole('checkbox')).toHaveCount(2)
  await expect(page.getByText('Còn 1 việc')).toBeVisible()
})

test('Công việc cá nhân lưu ngày tạo và trạng thái của AI OralCheck', async ({page}) => {
  await expect(page.getByText('AIOralCheck')).toBeVisible()
  await add(page, 'Luyện trả lời vấn đáp')
  await page.getByLabel('Luyện trả lời vấn đáp').check()
  await page.reload()
  await expect(page.getByText('Đã hoàn thành', {exact:true})).toBeVisible()
  await expect(page.getByText(/^Tạo ngày/)).toBeVisible()
  const [task] = await page.evaluate(() => JSON.parse(localStorage.getItem('todos')))
  expect(task.is_done).toBe(true)
  expect(Number.isFinite(Date.parse(task.created_at))).toBe(true)
})

test('Tiêu đề bản mới hiển thị trên tab và trang', async ({page}) => {
  await expect(page).toHaveTitle('Việc hôm nay')
  await expect(page.getByRole('heading', {name:'Việc hôm nay'})).toBeVisible()
})
