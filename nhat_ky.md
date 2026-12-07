# Nhật ký ba điểm dừng — Bài S2 (`todo-app`)

## Trước khi giao

- **Thư mục làm việc**: `d:\AI Driven\Session01\S2\todo-app` (mở đúng thư mục dự án, không mở thư mục cha).
- **Trạng thái ban đầu**:
  - Chạy `npm test` trước khi sửa: `# tests 4`, `# pass 4`, `# fail 0`.
  - Khởi tạo git và commit gốc trước khi giao việc: commit `3763a8d` (`init: trang thai goc todo-app truoc khi giao viec (4/4 test)`).
- **Việc chọn thực hiện**: Thêm hàm `searchByTitle(tasks, keyword)` để tìm việc theo chữ trong tên.
- **Định nghĩa**:
  - Đầu vào: `tasks` (mảng việc), `keyword` (chuỗi từ khóa).
  - Đầu ra: mảng việc mới gồm các việc có `title` chứa `keyword`, không phân biệt chữ hoa/thường và bỏ khoảng trắng thừa hai đầu của `keyword`.
  - Nếu `keyword` rỗng hoặc chỉ có khoảng trắng thì trả về bản sao của toàn bộ `tasks`, không làm biến đổi mảng gốc.
- **Tiêu chí "xong"**:
  1. `searchByTitle(tasks, 'họp')` trả về `T2` (`Họp nhóm`).
  2. `searchByTitle(tasks, '  báo cáo  ')` trả về `T1` (`Gửi báo cáo tuần`).
  3. `searchByTitle(tasks, 'khách mời')` trả về mảng rỗng `[]`.
  4. `searchByTitle(tasks, '   ')` trả về bản sao đủ 3 việc (`T1,T2,T3`), khác tham chiếu mảng gốc (`!== tasks`).
  5. Không sửa ba tệp test cũ (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`), không sửa `package.json`.
  6. `npm test` chạy đủ 8 test (4 cũ + 4 mới) và cả 8 đều qua (`# fail 0`).
- **Chế độ giao việc**: Plan mode, giữ việc nhỏ trong phạm vi 1–2 lượt gửi.

## Tóm tắt qua ba điểm dừng

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Kế hoạch | Chỉ bổ sung `searchByTitle(tasks, keyword)` vào `src/filters.js`, xuất thêm hàm mới, tạo tệp test mới `test/search.test.js` (4 test); không sửa hàm cũ, không sửa 3 tệp test cũ, không đụng `package.json`. | **Đồng ý** cho thực hiện theo kế hoạch. |
| Diff | `git status --short` chỉ có `M src/filters.js` (+6/-1 dòng, giữ nguyên `todayLocal` và `overdue`) và tệp mới `?? test/search.test.js` (4 test khớp đủ 4 tiêu chí). Không có tệp ngoài dự án hay thay đổi ngoài phạm vi. | **Đồng ý** nhận diff. |
| Lệnh | `npm test` (`node --test`), chỉ chạy bộ test, không có lệnh ghi/xóa ngoài dự án. | **Đồng ý**; kết quả `# tests 8`, `# pass 8`, `# fail 0` (tăng từ 4 lên 8 test). |

## Kế hoạch

- **Đọc thấy**:
  1. Thêm hàm `searchByTitle(tasks, keyword)` vào `src/filters.js` và xuất cùng `todayLocal`, `overdue`.
  2. Tạo tệp test riêng `test/search.test.js` kiểm tra 4 tình huống: khớp không phân biệt hoa/thường, có khoảng trắng hai đầu, không khớp từ khóa nào, và từ khóa rỗng trả bản sao mới.
  3. Giữ nguyên `todayLocal`, `overdue`, `package.json` và toàn bộ 3 tệp test cũ.
  4. Chạy `npm test` để xác nhận đủ 8/8 test qua.
- **Quyết định**: **Đồng ý** vì đúng phạm vi việc nhỏ đã đặt, không đụng các phần đang chạy ổn định.

## Diff

- **Đọc thấy**:
  - `src/filters.js`:
    ```diff
    -module.exports = { todayLocal, overdue };
    +function searchByTitle(tasks, keyword) {
    +  const q = String(keyword || '').trim().toLowerCase();
    +  if (!q) return tasks.slice();
    +  return tasks.filter(t => t.title.toLowerCase().includes(q));
    +}
    +module.exports = { todayLocal, overdue, searchByTitle };
    ```
  - `test/search.test.js` (tệp mới): kiểm tra đủ 4 tiêu chí với `node:test` và `node:assert`, kiểm tra cả `assert.notStrictEqual(res, tasks)` để đảm bảo không trả trực tiếp mảng gốc.
  - Ba tệp test cũ (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`) và `package.json` không hề bị sửa.
- **Quyết định**: **Đồng ý** nhận thay đổi.

## Lệnh

- **Đọc thấy**: Lệnh chạy là `npm test` (thực thi `node --test` trong `S2/todo-app`).
- **Kết quả**:
  - Trước khi giao việc: `# tests 4`, `# pass 4`, `# fail 0`.
  - Sau khi thêm tính năng: `# tests 8`, `# pass 8`, `# fail 0` (mã thoát `0`).
- **Quyết định**: **Đồng ý** — đủ cả 4 test cũ và 4 test mới, không có lỗi quay lại.

## Sau khi duyệt

- Đã commit thay đổi tính năng và test: commit `61bc861` (`feat: them ham searchByTitle va test tim viec theo ten (8/8 test)`).
- Đã kiểm tra lại `git diff 3763a8d..HEAD -- test/filters.test.js test/render.test.js test/tasks.test.js` trống (3 tệp test cũ còn nguyên vẹn).
- Ghi và commit tệp nhật ký `nhat_ky.md` vào repo, `git status --short` sạch.
