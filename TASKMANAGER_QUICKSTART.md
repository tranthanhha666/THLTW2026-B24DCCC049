# Task Manager - Quick Start Guide

Hướng dẫn nhanh về cách sử dụng ứng dụng Task Manager

## 🚀 Bắt đầu

### 1. Truy cập ứng dụng
Sau khi chạy server, truy cập: `http://localhost:8000/task-manager`

### 2. Tải dữ liệu mẫu (tuỳ chọn)
Để có dữ liệu demo để test, bạn có thể:
- Mở DevTools (F12)
- Chạy lệnh sau:
```javascript
import { initializeSampleData } from './utils/taskManagerHelpers';
initializeSampleData();
```

## 📱 Các trang chính

### Dashboard (`/task-manager`)
- **Tổng số task**: Tất cả các task bạn tạo
- **In Progress**: Số task đang được làm
- **Completed**: Số task hoàn thành
- **Overdue**: Số task hết hạn
- **Completion Rate**: Tỷ lệ hoàn thành (%)
- **Task Status Breakdown**: Phân chia trạng thái

### Kanban Board (`/task-manager/kanban`)
- **3 cột**: To Do | In Progress | Done
- **Kéo thả**: Drag task từ cột này sang cột khác
- **Thông tin task**: Hiển thị tên, mô tả, priority, deadline, tags
- **Nút hành động**: Edit hoặc Delete task

### Task List (`/task-manager/tasks`)
- **Bảng dữ liệu**: Liệt kê tất cả task
- **Tìm kiếm**: Gõ để tìm task
- **Lọc trạng thái**: To Do / In Progress / Done
- **Lọc ưu tiên**: High / Medium / Low
- **Sắp xếp**: Nhấp vào header cột để sắp xếp
- **Phân trang**: Chọn số dòng mỗi trang

## ✏️ Quản lý Task

### Tạo Task
1. Nhấp nút **"New Task"** (ở bất kỳ trang nào)
2. Điền thông tin:
   - **Task Title**: Tên task (bắt buộc)
   - **Description**: Mô tả chi tiết (bắt buộc)
   - **Priority**: Mức độ ưu tiên
     - High (Cao - đỏ)
     - Medium (Trung bình - cam)
     - Low (Thấp - xanh)
   - **Status**: Trạng thái hiện tại
   - **Deadline**: Ngày hết hạn (nếu có)
   - **Tags**: Thẻ phân loại (có thể thêm nhiều)
3. Nhấp **"Create Task"**

### Chỉnh sửa Task
1. **Trên Kanban**: Nhấp icon ✏️ trên task
2. **Trên Task List**: Nhấp icon ✏️ ở cột Actions
3. Sửa thông tin
4. Nhấp **"Update Task"**

### Xóa Task
1. Nhấp icon 🗑️ trên task
2. Xác nhận: "Are you sure?"
3. Task sẽ bị xóa vĩnh viễn

### Thay đổi trạng thái
- **Cách 1 - Drag-Drop**: Kéo task trên Kanban Board
- **Cách 2 - Form**: Chỉnh sửa task, đổi Status, Save

## 🎯 Tính năng nâng cao

### Tìm kiếm toàn bộ
```
Task List → Nhập từ khóa → Tìm thấy task theo tên hoặc mô tả
```

### Lọc theo ưu tiên
```
Task List → Dropdown "Filter by priority" → Chọn High/Medium/Low
```

### Lọc theo trạng thái
```
Task List → Dropdown "Filter by status" → Chọn To Do/In Progress/Done
```

### Sắp xếp theo deadline
```
Task List → Nhấp vào header "Deadline" → Sắp xếp tăng/giảm
```

## 💾 Dữ liệu

### Lưu trữ
- Dữ liệu được lưu tự động trong **localStorage** của trình duyệt
- Không cần server

### Khôi phục
- Refresh trang → Dữ liệu vẫn còn
- Xóa cache → Mất tất cả dữ liệu

### Backup (tuỳ chọn)
```javascript
// Lấy dữ liệu (copy để backup)
const backup = localStorage.getItem('taskmanager_tasks');
console.log(backup);

// Khôi phục từ backup
localStorage.setItem('taskmanager_tasks', backup);
```

## 🎨 Giao diện

### Màu sắc theo Priority
- 🔴 **Cao** (High): Đỏ
- 🟠 **Trung bình** (Medium): Cam
- 🟢 **Thấp** (Low): Xanh

### Trạng thái Task
- ⚪ **To Do**: Cần làm
- 🟡 **In Progress**: Đang làm
- ✅ **Done**: Hoàn thành

### Task Quá hạn
- Nếu deadline < ngày hôm nay + status ≠ Done → Hiển thị màu đỏ

## 🐛 Xử lý sự cố

### Task không lưu được
- Kiểm tra localStorage có đủ dung lượng không (5-10MB)
- Xoá một số task cũ
- Xoá cache trình duyệt

### Dữ liệu bị mất sau khi tắt trình duyệt
- Điều này là bình thường vì dùng localStorage
- Có thể backup dữ liệu qua console

### Drag-drop không hoạt động
- Refresh trang
- Thử trình duyệt khác (Chrome, Firefox, Edge)

## 📋 Checklist Sử dụng

- [ ] Tạo task mới
- [ ] Chỉnh sửa task
- [ ] Xóa task
- [ ] Kéo task trên Kanban
- [ ] Tìm kiếm task
- [ ] Lọc theo status/priority
- [ ] Xem Dashboard
- [ ] Xem Task List đầy đủ

## 📞 Hỗ trợ

Nếu gặp sự cố:
1. Kiểm tra console (F12) có lỗi không
2. Thử refresh trang
3. Thử xoá cache và load lại
4. Liên hệ: thanhpq@ptit.edu.vn

---

**Chúc bạn sử dụng hiệu quả! 🎉**
