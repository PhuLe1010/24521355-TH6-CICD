# Báo cáo thực hành 6 — CI/CD với GitHub Actions và Vercel

**Lê Phong Phú · 24521355 · IE104.R11**

| Thông tin | Kết quả |
|---|---|
| GitHub cá nhân | [PhuLe1010](https://github.com/PhuLe1010) |
| Kho mã nguồn | [PhuLe1010/24521355-TH6-CICD](https://github.com/PhuLe1010/24521355-TH6-CICD) |
| Website production | Chưa triển khai |

## Phần 1. Website Todo và kiểm thử

Bài này chuyển mục **Công việc cá nhân** của đồ án nhóm [AI OralCheck](https://github.com/HuanPham157/AI-Oral) sang Vite + React. [TaskDashboard.jsx](../src/TaskDashboard.jsx) dùng lại biểu tượng, cách trình bày từng việc, trạng thái và ngày tạo từ [TaskDashboard.tsx](https://github.com/HuanPham157/AI-Oral/blob/main/src/components/TaskDashboard.tsx). Phần đầu trang dùng logo của đồ án và tên cổng sinh viên. Mã chuyển thể được phân phối kèm [giấy phép MIT](../LICENSE) của dự án gốc.

Mỗi việc dùng các trường id, title, is_done và created_at như trong đồ án. Bản thực hành lưu dữ liệu trên trình duyệt thay cho Supabase và giảm giới hạn tên từ 120 xuống 100 ký tự theo đề. Khi đọc dữ liệu Todo cũ, ứng dụng chuyển trạng thái done sang is_done.

Ứng dụng Vite + React quản lý công việc trên trình duyệt. Người dùng nhập tên dài từ 1 đến 100 ký tự sau khi bỏ khoảng trắng ở hai đầu. Mỗi việc có checkbox mang tên việc và nút Xóa. Ba bộ lọc chỉ thay đổi danh sách hiển thị. Dòng “Còn N việc” luôn đếm toàn bộ công việc chưa hoàn thành. Khóa `todos` trong localStorage giữ danh sách và trạng thái sau khi tải lại.

![Ứng dụng Todo chạy trên máy](images/todo.png)

| Mức kiểm thử | Tệp | Kết quả | Nội dung |
|---|---|---:|---|
| Unit | [todo.test.js](../src/lib/todo.test.js) | 11/11 | Biên 0, 1, 100, 101 ký tự, khoảng trắng, đếm, đảo trạng thái, xóa và lọc |
| Giao diện | [App.test.jsx](../src/App.test.jsx) | 7/7 | Nhập liệu, báo lỗi, checkbox, bộ đếm, nút xóa, bộ lọc và dữ liệu cũ |
| E2E | [todo.spec.js](../e2e/todo.spec.js) | 6/6 | Chromium kiểm tra thêm, hoàn thành, lọc, xóa, tải lại, ngày tạo và trạng thái |

**Kết quả trên máy** — 24/24 ca đạt trên bản chuyển thể AI OralCheck, build thành công. Các ảnh nền tối được kết xuất từ đầu ra thực tế của lệnh.

![npm test](images/unit.png)

![npm run test:e2e](images/playwright.png)

## Phần 2. GitHub Actions

[Workflow CI](../.github/workflows/ci.yml) chạy khi mở hoặc cập nhật pull request và khi push lên main. Job `unit-and-build` cài đúng các phiên bản trong package-lock.json bằng npm ci, chạy Vitest và build. Job `e2e` phụ thuộc vào job trước qua `needs`, nên chỉ cài Chromium và chạy Playwright khi bước trước đạt.

**Lần chạy thành công.** [Workflow #1](https://github.com/PhuLe1010/24521355-TH6-CICD/actions/runs/49836707432) trên main hoàn tất trong 50 giây. Cả hai job đều đạt.

![Workflow CI thành công](images/ci-success.png)

**Thử nghiệm lỗi.** [PR #1](https://github.com/PhuLe1010/24521355-TH6-CICD/pull/1) trên nhánh `thu-loi` đổi kỳ vọng sau khi thêm một việc thành “Còn 2 việc”. Giao diện vẫn hiển thị “Còn 1 việc”. Vitest không tìm thấy nội dung kỳ vọng ở [App.test.jsx dòng 18](https://github.com/PhuLe1010/24521355-TH6-CICD/blob/f7d93c7d45caab0e226dcd277667aaa6fbaca402/src/App.test.jsx#L18). Job `unit-and-build` thất bại, `e2e` bị bỏ qua. PR đã đóng và không hợp nhất.

![PR thử lỗi](images/pr-error.png)

![Lần chạy thất bại trên GitHub Actions](images/ci-error.png)

[Log của job lỗi](https://github.com/PhuLe1010/24521355-TH6-CICD/actions/runs/49836798169/job/153559296372) và kết quả tái hiện trên máy cho cùng một dòng lỗi.

![Trích log GitHub Actions](images/fail.png)

![Trích log Vitest trên nhánh thu-loi](images/red.png)

## Phần 3. Bảo vệ main và pull request

Nhánh main yêu cầu mọi thay đổi đi qua PR. Số người duyệt bắt buộc là 0 vì đây là bài cá nhân. Hai check `unit-and-build` và `e2e` phải đạt và nhánh phải cập nhật với main. Quy tắc áp dụng cả với quản trị viên.

Các ảnh nền tối dưới đây được kết xuất từ dữ liệu trả về của GitHub CLI và Git. Ảnh cấu hình và trạng thái PR chỉ hiển thị các trường liên quan.

![Cấu hình bảo vệ main đọc lại từ GitHub API](images/protection.png)

**Thử push trực tiếp.** GitHub từ chối commit rỗng với mã GH006 và yêu cầu gửi thay đổi qua PR. Nhánh main giữ nguyên.

![Git từ chối push trực tiếp](images/push.png)

**Thử merge khi CI đỏ.** [PR #2](https://github.com/PhuLe1010/24521355-TH6-CICD/pull/2) dùng lại commit lỗi của PR #1 sau khi bật bảo vệ. GitHub trả về `mergeStateStatus: BLOCKED` khi PR đang mở. Hai lần chạy trên cùng commit xuất hiện trong danh sách check. PR đã đóng.

![GitHub xác nhận khóa merge](images/blocked.png)

### Các chức năng đã hợp nhất

| Pull request | Nhánh | Kiểm thử |
|---|---|---|
| [#3 — Hoàn thành](https://github.com/PhuLe1010/24521355-TH6-CICD/pull/3) | feature/hoan-thanh | Đảo trạng thái theo ID, cập nhật số việc và giữ trạng thái sau tải lại |
| [#4 — Xóa](https://github.com/PhuLe1010/24521355-TH6-CICD/pull/4) | feature/xoa | Xóa đúng việc khi trùng tên, đồng bộ giao diện và localStorage |
| [#5 — Lọc](https://github.com/PhuLe1010/24521355-TH6-CICD/pull/5) | feature/loc | Chuyển giữa ba bộ lọc, giữ bộ đếm theo toàn danh sách |

![Danh sách PR đã hợp nhất](images/merged.png)

## Phần 4. Triển khai Vercel

Thay đổi dự kiến trên nhánh feature/tieu-de là đổi tiêu đề trên tab và trên trang từ “Danh sách công việc” thành “Việc hôm nay”. Bản Preview dùng để kiểm tra thay đổi trước khi merge vào main. Bản Production phục vụ người dùng sau khi Vercel triển khai main.

| Minh chứng | Trạng thái |
|---|---|
| URL Preview của PR đổi tiêu đề | Chưa có |
| URL Production | Chưa có |
| Thời gian từ lúc merge đến lúc tiêu đề production thay đổi | Chưa đo |
