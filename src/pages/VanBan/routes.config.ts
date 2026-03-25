/**
 * Routes configuration example for VanBan (Graduation Certificate) module
 * Add these routes to your main config/routes.ts
 */

export const vanBanRoutes = [
  {
    path: '/vanban',
    name: 'Quản lý Văn bằng',
    icon: 'file-text',
    access: 'admin', // Chỉ admin có quyền truy cập
    routes: [
      {
        path: '/vanban/admin',
        name: 'Quản lý & Cấu hình',
        component: './VanBan/Admin',
      },
      {
        path: '/vanban/search',
        name: 'Tra cứu Văn bằng',
        component: './VanBan/Search',
        layout: false, // Không sử dụng layout mặc định (dành cho public)
      },
    ],
  },
];

/**
 * Hoặc sử dụng component Management
 * 
 * Thêm vào routes của bạn:
 * 
 * {
 *   path: '/vanban',
 *   name: 'Quản lý Văn bằng',
 *   icon: 'file-text',
 *   component: './VanBan/index',
 *   access: 'admin',
 * },
 * {
 *   path: '/vanban/search',
 *   name: 'Tra cứu',
 *   component: './VanBan/Search',
 *   layout: false,
 * },
 */
