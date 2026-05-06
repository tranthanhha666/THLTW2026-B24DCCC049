# Task Manager Application

Ứng dụng quản lý công việc cá nhân với tính năng Kanban Board, giúp bạn theo dõi và quản lý danh sách công việc một cách hiệu quả.

## Tính năng chính

### 1. **Dashboard** (`/task-manager`)
- Hiển thị tổng số task
- Hiển thị số task hoàn thành
- Hiển thị số task quá hạn
- Hiển thị số task đang làm
- Hiển thị tỷ lệ hoàn thành
- Thống kê trạng thái task

### 2. **Kanban Board** (`/task-manager/kanban`)
- Hiển thị task theo 3 cột:
  - **To Do**: Các task cần làm
  - **In Progress**: Các task đang làm
  - **Done**: Các task đã hoàn thành
- Hỗ trợ kéo thả (drag-drop) task giữa các cột bằng `react-beautiful-dnd`
- Hiển thị thông tin task: tên, mô tả, priority, deadline, tags
- Đánh dấu task quá hạn với màu đỏ
- Nút Edit và Delete cho từng task

### 3. **Task List** (`/task-manager/tasks`)
- Hiển thị task dưới dạng Table của Ant Design
- Các cột: Tên task, Mô tả, Trạng thái, Ưu tiên, Deadline, Tags, Ngày tạo
- Hỗ trợ **lọc theo trạng thái** (To Do, In Progress, Done)
- Hỗ trợ **lọc theo ưu tiên** (High, Medium, Low)
- Hỗ trợ **tìm kiếm** theo tên task hoặc mô tả
- Hỗ trợ **sắp xếp** theo deadline, ngày tạo
- Nút Edit và Delete cho từng task

### 4. **Task Form** (Modal)
- Tạo task mới
- Chỉnh sửa task hiện có
- Các trường thông tin:
  - **Tên task** (bắt buộc)
  - **Mô tả** (bắt buộc)
  - **Ưu tiên**: Cao, Trung bình, Thấp
  - **Trạng thái**: To Do, In Progress, Done
  - **Deadline**: Ngày và giờ
  - **Tags**: Thẻ để phân loại task

### 5. **Lưu dữ liệu**
- Tất cả dữ liệu được lưu xuống **localStorage** của trình duyệt
- Dữ liệu sẽ được tự động load lại khi refresh trang
- Không cần kết nối server để sử dụng

## Cài đặt

### 1. Install dependencies
```bash
npm install
```

### 2. Chạy ứng dụng
```bash
npm start
```

Hoặc để chạy ở chế độ dev:
```bash
npm run start:dev
```

## Cấu trúc thư mục

```
src/
├── components/TaskManager/
│   ├── Dashboard/               # Trang dashboard hiển thị thống kê
│   │   ├── index.tsx
│   │   └── index.less
│   ├── KanbanBoard/             # Kanban board với drag-drop
│   │   ├── index.tsx
│   │   └── index.less
│   ├── TaskList/                # Danh sách task với table
│   │   ├── index.tsx
│   │   └── index.less
│   ├── TaskForm/                # Form tạo/chỉnh sửa task
│   │   ├── index.tsx
│   │   └── index.less
│   └── index.ts
├── pages/TaskManager/
│   ├── Dashboard/
│   │   └── index.tsx
│   ├── Kanban/
│   │   └── index.tsx
│   └── TaskList/
│       └── index.tsx
├── services/taskmanager/
│   └── index.ts                 # Service quản lý task, localStorage
├── models/taskmanager/
│   └── index.ts                 # TypeScript interfaces
```

## Sử dụng

### Tạo task mới
1. Nhấp vào nút **"New Task"** ở bất kỳ trang nào
2. Điền thông tin task (tên, mô tả, ưu tiên, deadline, tags)
3. Nhấp **"Create Task"** để lưu

### Chỉnh sửa task
1. Nhấp icon **Edit** (✏️) trên task
2. Sửa thông tin cần thiết
3. Nhấp **"Update Task"** để lưu

### Xóa task
1. Nhấp icon **Delete** (🗑️) trên task
2. Xác nhận xóa

### Di chuyển task (Drag-Drop)
- Trên **Kanban Board**: kéo task từ cột này sang cột khác để thay đổi trạng thái

### Tìm kiếm và lọc task
- Trên **Task List**: sử dụng các ô tìm kiếm và dropdown để lọc task

## Công nghệ sử dụng

- **React 17**: UI framework
- **TypeScript**: Type safety
- **Ant Design 4.21**: Component library
- **react-beautiful-dnd 13.1**: Drag-drop functionality
- **Umi 3.5**: Framework & routing
- **moment.js**: Date/time handling
- **localStorage**: Data persistence

## API Service

### TaskManagerService

#### `getAllTasks(): Task[]`
Lấy tất cả task từ localStorage

#### `addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task`
Thêm task mới

#### `updateTask(id: string, updates: Partial<Task>): Task | null`
Cập nhật task

#### `deleteTask(id: string): boolean`
Xóa task

#### `getTaskById(id: string): Task | null`
Lấy task theo ID

#### `getTasksByStatus(status: Task['status']): Task[]`
Lấy task theo trạng thái

#### `getTaskStats(): TaskStats`
Lấy thống kê task

#### `updateTaskStatus(id: string, status: Task['status']): Task | null`
Cập nhật trạng thái task (dùng cho drag-drop)

#### `searchTasks(keyword: string): Task[]`
Tìm kiếm task theo từ khóa

#### `filterByPriority(priority: Task['priority']): Task[]`
Lọc task theo ưu tiên

#### `getOverdueTasks(): Task[]`
Lấy task quá hạn

## Tập tin Model

### Task Interface
```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'inProgress' | 'done';
  priority: 'high' | 'medium' | 'low';
  deadline?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}
```

### TaskStats Interface
```typescript
interface TaskStats {
  total: number;
  completed: number;
  overdue: number;
  inProgress: number;
}
```

## Lưu ý

1. **localStorage limit**: Trình duyệt có giới hạn dung lượng localStorage (~5-10MB). Nếu có quá nhiều task, dữ liệu có thể không lưu được.

2. **Dữ liệu local**: Dữ liệu chỉ lưu trên máy tính hiện tại. Nếu xóa localStorage hoặc sử dụng chế độ "Private browsing", dữ liệu sẽ bị mất.

3. **Sync giữa tab**: Nếu mở ứng dụng ở nhiều tab, dữ liệu được cập nhật tự động khi thay đổi ở tab khác.

## Phát triển thêm

Các tính năng có thể thêm vào trong tương lai:
- Đồng bộ dữ liệu với server
- Xuất task ra file PDF/Excel
- Nhắc nhở deadline qua thông báo
- Chia sẻ task với người khác
- Báo cáo thống kê chi tiết
- Lịch sử thay đổi task
- Filter theo tags
- Phân chia task thành sub-tasks

## Support

Nếu có vấn đề hoặc câu hỏi, hãy liên hệ: thanhpq@ptit.edu.vn
