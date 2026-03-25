/**
 * INTEGRATION GUIDE - Hướng dẫn tích hợp module Quản lý Văn bằng
 * 
 * Theo dõi các bước dưới đây để tích hợp đầy đủ module vào ứng dụng của bạn
 */

// ============================================================
// BƯỚC 1: Cấu hình Routes
// ============================================================
// File: config/routes.ts

// Thêm vào mảng routes:
export const routes = [
  // ... routes khác
  
  {
    path: '/vanban',
    name: 'Quản lý Văn bằng',
    icon: 'file-text',
    access: 'admin', // Chỉ admin truy cập
    component: './VanBan/Admin',
  },
  {
    path: '/vanban/search',
    name: 'Tra cứu Văn bằng',
    component: './VanBan/Search',
    layout: false, // Dành cho người dùng công khai
    hideInMenu: true, // Ẩn khỏi menu
  },
];

// ============================================================
// BƯỚC 2: Cấu hình Models/Hooks
// ============================================================
// File: src/models/import.ts

import { useState } from 'react';
import vanban from './vanban';

export default {
  // ... models khác
  vanban,
};

// ============================================================
// BƯỚC 3: Thêm Localization
// ============================================================
// File: src/locales/vi-VN.ts

import { vanBanLocale } from '@/pages/VanBan/locales.vi-VN';

export default {
  // ... other locales
  ...vanBanLocale,
};

// File: src/locales/en-US.ts

import { vanBanLocaleEN } from '@/pages/VanBan/locales.en-US';

export default {
  // ... other locales
  ...vanBanLocaleEN,
};

// ============================================================
// BƯỚC 4: Cấu hình Menu (Optional)
// ============================================================
// File: src/components/RightContent/index.tsx hoặc nơi bạn quản lý menu

// Đã tự động hiển thị trong menu từ routes configuration

// ============================================================
// BƯỚC 5: Cấu hình Backend API (Important!)
// ============================================================
// Backend phải implement các endpoints sau:

/*
CERTIFICATE REGISTER (SỔ VĂN BẰNG)
POST   /api/van-ban/so-van-bang
GET    /api/van-ban/so-van-bang
GET    /api/van-ban/so-van-bang/:id
PUT    /api/van-ban/so-van-bang/:id
DELETE /api/van-ban/so-van-bang/:id
GET    /api/van-ban/so-van-bang/current

GRADUATE DECISION (QUYẾT ĐỊNH)
POST   /api/van-ban/quyet-dinh
GET    /api/van-ban/quyet-dinh
GET    /api/van-ban/quyet-dinh/:id
PUT    /api/van-ban/quyet-dinh/:id
DELETE /api/van-ban/quyet-dinh/:id
PATCH  /api/van-ban/quyet-dinh/:id/publish

FORM FIELD CONFIG (TRƯỜNG THÔNG TIN)
POST   /api/van-ban/truong-thong-tin
GET    /api/van-ban/truong-thong-tin
GET    /api/van-ban/truong-thong-tin/:id
PUT    /api/van-ban/truong-thong-tin/:id
DELETE /api/van-ban/truong-thong-tin/:id

CERTIFICATE INFORMATION (THÔNG TIN VĂN BẰNG)
POST   /api/van-ban/thong-tin-van-bang
GET    /api/van-ban/thong-tin-van-bang
GET    /api/van-ban/thong-tin-van-bang/:id
PUT    /api/van-ban/thong-tin-van-bang/:id
DELETE /api/van-ban/thong-tin-van-bang/:id
POST   /api/van-ban/thong-tin-van-bang/import/:quyetDinhId
GET    /api/van-ban/thong-tin-van-bang/export

SEARCH (TRA CỨU)
POST   /api/van-ban/tra-cuu/search
GET    /api/van-ban/tra-cuu/log/:quyetDinhId
GET    /api/van-ban/tra-cuu/stats
*/

// ============================================================
// BƯỚC 6: Kiểm tra Permissions (Access Control)
// ============================================================
// File: src/access.ts hoặc nơi quản lý permission

export default (initialState: any) => {
  return {
    canViewVanBan: initialState?.currentUser?.role === 'admin',
    canSearchVanBan: true, // Public có thể tra cứu
  };
};

// Sử dụng trong Routes:
// {
//   path: '/vanban',
//   access: 'canViewVanBan',
// }

// ============================================================
// BƯỚC 7: Cấu hình Service/API Base URL
// ============================================================
// File: config/config.ts hoặc src/utils/axios.ts

// Đảm bảo axios được cấu hình để gọi API đúng:
// const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

// ============================================================
// BƯỚC 8: Tệp Cấu Trúc Dự Án Kết Quả
// ============================================================

/*
src/
├── models/
│   └── vanban/
│       ├── index.ts
│       ├── typing.d.ts
│       └── usage.md
│
├── services/
│   └── VanBan/
│       ├── index.ts          (tất cả các service functions)
│       ├── constant.ts       (endpoints & constants)
│       └── typing.d.ts       (API response types)
│
├── pages/
│   └── VanBan/
│       ├── index.tsx         (Main management page)
│       ├── Admin.tsx         (Admin panel with tabs)
│       ├── Search.tsx        (Public search page)
│       ├── README.md         (Documentation)
│       ├── routes.config.ts  (Routes configuration)
│       ├── locales.vi-VN.ts  (Vietnamese translations)
│       ├── locales.en-US.ts  (English translations)
│       ├── API_RESPONSE_EXAMPLES.md (API examples)
│       └── components/
│           ├── SoVanBangForm.tsx
│           ├── QuyetDinhForm.tsx
│           ├── QuyetDinhFormDetail.tsx
│           ├── TruongThongTinManagement.tsx
│           ├── TruongThongTinForm.tsx
│           ├── ThongTinVanBangManagement.tsx
│           └── ThongTinVanBangForm.tsx
│
├── locales/
│   ├── vi-VN.ts             (import vanBanLocale)
│   └── en-US.ts             (import vanBanLocaleEN)
│
└── config/
    └── routes.ts            (include van ban routes)
*/

// ============================================================
// BƯỚC 9: Testing
// ============================================================

// 1. Kiểm tra Admin Page:
//    - Truy cập http://localhost:8000/vanban
//    - Tạo sổ văn bằng
//    - Tạo quyết định
//    - Cấu hình trường thông tin
//    - Quản lý văn bằng

// 2. Kiểm tra Search Page:
//    - Truy cập http://localhost:8000/vanban/search
//    - Nhập 2 tham số để tra cứu
//    - Xem chi tiết

// ============================================================
// BƯỚC 10: Troubleshooting
// ============================================================

// Nếu gặp lỗi:
// 1. API không kết nối?
//    - Kiểm tra URL base API trong config
//    - Kiểm tra CORS configuration
//    - Kiểm tra backend đã start

// 2. Routes không hiển thị?
//    - Kiểm tra routes.ts configuration
//    - Clear cache, reload page
//    - Kiểm tra permissions/access config

// 3. Model không tải?
//    - Kiểm tra models/import.ts
//    - Kiểm tra named export trong model

// 4. Locales không hiển thị?
//    - Kiểm tra import trong locales files
//    - Kiểm tra i18n configuration

// ============================================================
// DEPLOYMENT NOTES
// ============================================================

// 1. Database Initialization:
//    - Chạy migrations để tạo các table
//    - Khởi tạo dữ liệu mẫu (nếu cần)

// 2. Cấu hình Environment:
//    - Set REACT_APP_API_URL cho production
//    - Cấu hình CORS cho domain production
//    - Enable HTTPS nếu cần

// 3. Performance:
//    - Implement pagination cho danh sách
//    - Cache dữ liệu nếu cần
//    - Optimize API queries

// 4. Security:
//    - Bảo vệ routes với access control
//    - Validate dữ liệu trên cả client và server
//    - Sanitize dữ liệu người dùng

export default {};
