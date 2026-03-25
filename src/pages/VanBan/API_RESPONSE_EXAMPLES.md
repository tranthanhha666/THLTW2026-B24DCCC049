/**
 * Example API Response Types
 * These are example responses from the backend API
 */

// Get Certificate Register List
{
  "code": 200,
  "data": [
    {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "nam": 2024,
      "soDauTienVaoSo": 1,
      "soHieuVanBangTiepTheo": "2024/001",
      "trangThai": "active",
      "ngayTao": "2024-01-15T10:30:00Z",
      "ngayCapNhat": "2024-01-15T10:30:00Z"
    }
  ]
}

// Get Graduate Decision List
{
  "code": 200,
  "data": [
    {
      "id": "223e4567-e89b-12d3-a456-426614174000",
      "soQD": "QĐ.2024.001",
      "ngayBanHanh": "2024-06-15",
      "trichYeu": "Quyết định về việc công bố danh sách tốt nghiệp khóa 2020-2024",
      "soVanBangId": "123e4567-e89b-12d3-a456-426614174000",
      "tongSoSinhVien": 250,
      "trangThai": "published",
      "ngayTao": "2024-06-01T10:30:00Z",
      "ngayCapNhat": "2024-06-15T14:20:00Z"
    }
  ]
}

// Get Form Field Configuration
{
  "code": 200,
  "data": [
    {
      "id": "323e4567-e89b-12d3-a456-426614174000",
      "ten": "Điểm trung bình",
      "kieuDuLieu": "number",
      "batBuoc": true,
      "thuTu": 1,
      "ngayTao": "2024-01-10T10:30:00Z",
      "ngayCapNhat": "2024-01-10T10:30:00Z"
    },
    {
      "id": "423e4567-e89b-12d3-a456-426614174000",
      "ten": "Xếp hạng",
      "kieuDuLieu": "string",
      "batBuoc": false,
      "thuTu": 2,
      "ngayTao": "2024-01-10T10:30:00Z",
      "ngayCapNhat": "2024-01-10T10:30:00Z"
    }
  ]
}

// Get Certificate Information List
{
  "code": 200,
  "data": [
    {
      "id": "523e4567-e89b-12d3-a456-426614174000",
      "soVaoSo": 1,
      "soHieuVanBang": "2024/001/SV001",
      "maSinhVien": "SV001",
      "hoTen": "Nguyễn Văn A",
      "ngaySinh": "2002-05-15",
      "quyetDinhId": "223e4567-e89b-12d3-a456-426614174000",
      "soVanBangId": "123e4567-e89b-12d3-a456-426614174000",
      "duLieuThem": {
        "323e4567-e89b-12d3-a456-426614174000": 3.8,
        "423e4567-e89b-12d3-a456-426614174000": "Xuất sắc"
      },
      "trangThai": "completed",
      "ngayTao": "2024-06-20T10:30:00Z",
      "ngayCapNhat": "2024-06-20T10:30:00Z"
    }
  ],
  "total": 250
}

// Search Certificate Result
{
  "code": 200,
  "data": [
    {
      "id": "523e4567-e89b-12d3-a456-426614174000",
      "soVaoSo": 1,
      "soHieuVanBang": "2024/001/SV001",
      "maSinhVien": "SV001",
      "hoTen": "Nguyễn Văn A",
      "ngaySinh": "2002-05-15",
      "quyetDinhId": "223e4567-e89b-12d3-a456-426614174000",
      "soVanBangId": "123e4567-e89b-12d3-a456-426614174000",
      "duLieuThem": {
        "323e4567-e89b-12d3-a456-426614174000": 3.8,
        "423e4567-e89b-12d3-a456-426614174000": "Xuất sắc"
      },
      "trangThai": "completed"
    }
  ],
  "total": 1
}

// Search Statistics
{
  "code": 200,
  "data": {
    "totalSearches": 1523,
    "lastUpdated": "2024-12-20T15:30:00Z",
    "searchesByDecision": {
      "223e4567-e89b-12d3-a456-426614174000": 456,
      "323e4567-e89b-12d3-a456-426614174000": 234
    }
  }
}

// Create/Update Success Response
{
  "code": 200,
  "message": "Tạo thành công",
  "data": {
    "id": "623e4567-e89b-12d3-a456-426614174000",
    // ... returned entity data
  }
}

// Error Response
{
  "code": 400,
  "message": "Validation failed",
  "detail": {
    "errorCode": "VALIDATION_ERROR",
    "message": "Vui lòng nhập ít nhất 2 tham số tìm kiếm"
  }
}
