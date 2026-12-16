# AIOralCheck — Công việc cá nhân

Bài thực hành 6 môn IE104 của Lê Phong Phú (24521355). Ứng dụng Todo chạy trên trình duyệt, dùng Vite, React và localStorage.

Bài này chuyển mục **Công việc cá nhân** của đồ án nhóm [AI OralCheck](https://github.com/HuanPham157/AI-Oral) sang Vite + React. [TaskDashboard.jsx](src/TaskDashboard.jsx) dùng lại biểu tượng, cách trình bày từng việc, trạng thái và ngày tạo từ [TaskDashboard.tsx](https://github.com/HuanPham157/AI-Oral/blob/main/src/components/TaskDashboard.tsx). Phần đầu trang dùng logo của đồ án và tên cổng sinh viên. Mã chuyển thể được phân phối kèm [giấy phép MIT](LICENSE) của dự án gốc.

## Chạy trên máy

Dùng Node.js 24 và mở terminal ở thư mục chứa package.json.

```sh
npm ci
npx playwright install chromium
npm test
npm run build
npm run test:e2e
npm run dev
```

Playwright tự build và bật bản xem thử ở cổng 4173. Dữ liệu nằm trong khóa `todos` của trình duyệt trên từng tên miền.

## Kiểm thử và triển khai

- [Báo cáo thực hành](docs/BAO_CAO.md)
- [Workflow CI](.github/workflows/ci.yml)
- Vercel dùng preset Vite, lệnh `npm run build`, thư mục `dist` và nhánh production `main`.
