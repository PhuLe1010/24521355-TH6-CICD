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
