# Quản lý Văn bằng - Hệ thống Quản lý Sổ Văn Bằng Tốt Nghiệp

## Mô tả
Ứng dụng giúp phòng chuyên viên quản lý sổ văn bằng tốt nghiệp và cho phép người dùng tra cứu thông tin văn bằng.

## Các Tính Năng Chính

### 1. Quản Lý Sổ Văn Bằng
- **Tạo sổ văn bằng mới** cho mỗi năm với số đầu tiên vào sổ tự động tăng dần
- **Quản lý trạng thái** (đang sử dụng/không sử dụng)
- **Reset số vào sổ** về 1 khi mở sổ mới
- **Lịch sử sổ văn bằng** theo từng năm

### 2. Quyết Định Tốt Nghiệp
- **Tạo quyết định tốt nghiệp** với số QĐ, ngày ban hành, trích yếu
- **Liên kết với sổ văn bằng** để theo dõi quyết định nào sử dụng sổ nào
- **Quản lý trạng thái** (nháp/công bố/đóng)
- **Số sinh viên** trong mỗi đợt tốt nghiệp

### 3. Cấu Hình Biểu Mẫu Phụ Lục Văn Bằng
- **Admin cấu hình các trường thông tin** tùy chỉnh (Điểm trung bình, Xếp hạng, etc.)
- **Kiểu dữ liệu**: String, Number, Date
- **Bắt buộc hay tùy chọn** cho từng trường
- **Thứ tự hiển thị** của các trường
- **CRUD (Create, Read, Update, Delete)** các trường

### 4. Thông Tin Văn Bằng
- **5 trường mặc định**: Số vào sổ, Số hiệu văn bằng, MSV, Họ tên, Ngày sinh
- **Các trường bổ sung** từ cấu hình biểu mẫu
- **Số vào sổ tự động tăng** dựa trên sổ văn bằng hiện tại, không cho chỉnh sửa
- **Số hiệu văn bằng tự động sinh** nếu trống
- **CRUD các thông tin văn bằng**
- **Nhập từ file Excel** (optional)
- **Xuất dữ liệu ra Excel**

### 5. Tra Cứu Văn Bằng
- **Người dùng public có thể tra cứu** thông tin văn bằng
- **Tham số tìm kiếm**: Số hiệu văn bằng, Số vào sổ, MSV, Họ tên, Ngày sinh
- **Yêu cầu nhập ít nhất 2 tham số** để tìm kiếm
- **Ghi nhận tổng số lượt tra cứu** theo quyết định tốt nghiệp
- **Thống kê tra cứu** (tổng lượt tra cứu, ngày cập nhật)

## Cấu Trúc Project

```
src/
├── models/vanban/
│   ├── index.ts              # Model definition
│   └── typing.d.ts           # TypeScript interfaces
├── services/VanBan/
│   ├── index.ts              # API service calls
│   ├── constant.ts           # API endpoints & constants
│   └── typing.d.ts           # API type definitions
└── pages/VanBan/
    ├── index.tsx             # Main management page (Sổ + Quyết Định)
    ├── Search.tsx            # Public search page
    ├── Admin.tsx             # Admin panel with all features
    └── components/
        ├── SoVanBangForm.tsx
        ├── QuyetDinhForm.tsx
        ├── QuyetDinhFormDetail.tsx
        ├── TruongThongTinManagement.tsx
        ├── TruongThongTinForm.tsx
        ├── ThongTinVanBangManagement.tsx
        └── ThongTinVanBangForm.tsx
```

## Hướng Dẫn Sử Dụng

### Cho Admin/Quản Lý Viên

1. **Cấu hình trường thông tin** (Admin)
   - Truy cập: `/vanban/admin` → Tab "Cấu hình Trường Thông Tin"
   - Thêm các trường như: Điểm trung bình, Xếp hạng, etc.
   - Chọn kiểu dữ liệu và đặt thứ tự

2. **Tạo Sổ Văn Bằng**
   - Truy cập: `/vanban/admin` → Tab "Quản lý Sổ & Quyết Định"
   - Nhập năm và số đầu tiên vào sổ

3. **Tạo Quyết Định Tốt Nghiệp**
   - Chọn sổ văn bằng
   - Nhập số QĐ, ngày ban hành, trích yếu
   - Nhập số sinh viên trong đợt

4. **Quản Lý Danh Sách Văn Bằng**
   - Chọn quyết định từ bộ lọc
   - Thêm mới các bảng điểm/thông tin sinh viên
   - Hỗ trợ nhập từ file Excel
   - Xuất dữ liệu ra Excel

### Cho Người Dùng

1. **Tra Cứu Văn Bằng**
   - Truy cập: `/vanban/search`
   - Nhập ít nhất 2 tham số tìm kiếm
   - Xem chi tiết thông tin văn bằng

## API Endpoints

```
POST   /api/van-ban/so-van-bang           # Create
GET    /api/van-ban/so-van-bang           # List
GET    /api/van-ban/so-van-bang/:id       # GetDetail
PUT    /api/van-ban/so-van-bang/:id       # Update
DELETE /api/van-ban/so-van-bang/:id       # Delete

POST   /api/van-ban/quyet-dinh
GET    /api/van-ban/quyet-dinh
GET    /api/van-ban/quyet-dinh/:id
PUT    /api/van-ban/quyet-dinh/:id
DELETE /api/van-ban/quyet-dinh/:id
PATCH  /api/van-ban/quyet-dinh/:id/publish # Publish

POST   /api/van-ban/truong-thong-tin
GET    /api/van-ban/truong-thong-tin
GET    /api/van-ban/truong-thong-tin/:id
PUT    /api/van-ban/truong-thong-tin/:id
DELETE /api/van-ban/truong-thong-tin/:id

POST   /api/van-ban/thong-tin-van-bang
GET    /api/van-ban/thong-tin-van-bang
GET    /api/van-ban/thong-tin-van-bang/:id
PUT    /api/van-ban/thong-tin-van-bang/:id
DELETE /api/van-ban/thong-tin-van-bang/:id
POST   /api/van-ban/thong-tin-van-bang/import/:quyetDinhId
GET    /api/van-ban/thong-tin-van-bang/export

POST   /api/van-ban/tra-cuu/search        # Search
GET    /api/van-ban/tra-cuu/log/:quyetDinhId
GET    /api/van-ban/tra-cuu/stats
```

## Database Schema (Example)

### SoVanBang
```sql
CREATE TABLE so_van_bang (
  id UUID PRIMARY KEY,
  nam INT NOT NULL,
  so_dau_tien_vao_so INT NOT NULL,
  so_hieu_van_bang_tiep_theo VARCHAR(255),
  trang_thai VARCHAR(50),
  ngay_tao TIMESTAMP,
  ngay_cap_nhat TIMESTAMP
);
```

### QuyetDinh
```sql
CREATE TABLE quyet_dinh (
  id UUID PRIMARY KEY,
  so_qd VARCHAR(255) NOT NULL,
  ngay_ban_hanh DATE,
  trich_yeu TEXT,
  so_van_bang_id UUID REFERENCES so_van_bang(id),
  tong_so_sinh_vien INT,
  trang_thai VARCHAR(50),
  ngay_tao TIMESTAMP,
  ngay_cap_nhat TIMESTAMP
);
```

### TruongThongTin
```sql
CREATE TABLE truong_thong_tin (
  id UUID PRIMARY KEY,
  ten VARCHAR(255) NOT NULL,
  kieu_du_lieu VARCHAR(50),
  bat_buoc BOOLEAN,
  thu_tu INT,
  ngay_tao TIMESTAMP,
  ngay_cap_nhat TIMESTAMP
);
```

### ThongTinVanBang
```sql
CREATE TABLE thong_tin_van_bang (
  id UUID PRIMARY KEY,
  so_vao_so INT NOT NULL,
  so_hieu_van_bang VARCHAR(255),
  ma_sinh_vien VARCHAR(255),
  ho_ten VARCHAR(255),
  ngay_sinh DATE,
  quyet_dinh_id UUID REFERENCES quyet_dinh(id),
  so_van_bang_id UUID REFERENCES so_van_bang(id),
  du_lieu_them JSONB,
  trang_thai VARCHAR(50),
  ngay_tao TIMESTAMP,
  ngay_cap_nhat TIMESTAMP
);
```

### TraCuuLog
```sql
CREATE TABLE tra_cuu_log (
  id UUID PRIMARY KEY,
  quyet_dinh_id UUID REFERENCES quyet_dinh(id),
  ngay_tra_cuu TIMESTAMP,
  tham_so_tim VARCHAR(255)
);
```

## Hướng Dẫn Tích Hợp

### 1. Routing
Thêm vào `config/routes.ts`:
```typescript
{
  path: '/vanban',
  component: './VanBan/Admin',
  name: 'Quản lý Văn bằng',
  access: 'admin',
},
{
  path: '/vanban/search',
  component: './VanBan/Search',
  name: 'Tra cứu Văn bằng',
  layout: false,
},
```

### 2. Localization
Thêm vào language files:
```typescript
// en-US.ts
'vanban.title': 'Graduation Certificate Management',
'vanban.sovanbang': 'Certificate Register',
'vanban.quyetdinh': 'Graduation Decision',
```

### 3. Model Hook
Model/Hook được tự động cấp:
```typescript
// useModel('vanban')
const { data, loading, error } = useModel('vanban');
```

## Ghi Chú Kỹ Thuật

- **Framework**: React + TypeScript
- **UI Library**: Ant Design
- **Data Management**: UmiJS Models
- **Http Client**: Axios
- **Date Handling**: Dayjs
- **State Management**: React Hooks + UmiJS useModel

## TODO / Future Enhancements

- [ ] Batch Import từ Excel
- [ ] Email notification khi tra cứu
- [ ] QR code generation cho văn bằng
- [ ] PDF export với template tùy chỉnh
- [ ] Signature/Approval workflow
- [ ] Mobile app integration
- [ ] Advanced statistics dashboard

## License
Private - Dành cho sử dụng nội bộ
