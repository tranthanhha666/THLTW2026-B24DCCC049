export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	// TRAVEL PLANNING SYSTEM
	{
		name: 'Du lịch',
		path: '/travel',
		icon: 'GlobalOutlined',
		routes: [
			{
				name: 'Khám phá',
				path: 'explore',
				component: './Travel/Home',
			},
			{
				name: 'Tạo lịch trình',
				path: 'itinerary',
				component: './Travel/Itinerary',
			},
			{
				name: 'Quản lý ngân sách',
				path: 'budget',
				component: './Travel/Budget',
			},
			{
				name: 'Quản lý điểm đến (Admin)',
				path: 'destination-admin',
				component: './Travel/Destination',
			},
			{
				name: 'Thống kê (Admin)',
				path: 'statistics',
				component: './Travel/Statistics',
			},
		],
	},

	// CLUB MANAGEMENT SYSTEM
	{
		name: 'CLB',
		path: '/club',
		icon: 'TeamOutlined',
		routes: [
			{
				name: 'Danh sách CLB',
				path: 'list',
				component: './Club',
			},
			{
				name: 'Đơn đăng ký',
				path: 'registration',
				component: './Registration',
			},
			{
				name: 'Quản lý thành viên',
				path: 'member',
				component: './Member',
			},
			{
				name: 'Báo cáo & Thống kê',
				path: 'statistics',
				component: './Statistics',
			},
		],
	},

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
