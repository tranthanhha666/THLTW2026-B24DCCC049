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
	{
		path: '/guess-number',
		name: 'Guess number',
		icon: 'QuestionCircleOutlined',
		component: './Game/GuessNumber',
	},
	{
		path: '/rps',
		name: 'Oẳn Tù Tì',
		icon: 'ScissorOutlined',
		component: './Game/RockPaperScissors',
	},
	// question bank menu group
	{
		name: 'Ngân hàng câu hỏi',
		path: '/question-bank',
		icon: 'BookOutlined',
		routes: [
			{
				path: '/question-bank/knowledge',
				name: 'Khối kiến thức',
				component: './QuestionBank/KnowledgeBlocks',
			},
			{
				path: '/question-bank/subjects',
				name: 'Môn học',
				component: './QuestionBank/Subjects',
			},
			{
				path: '/question-bank/questions',
				name: 'Câu hỏi',
				component: './QuestionBank/Questions',
			},
			{
				path: '/question-bank/exams',
				name: 'Đề thi',
				component: './QuestionBank/Exams',
			},
		],
	},
	{
		path: '/study-tracker',
		name: 'Học tập',
		icon: 'BookOutlined',
		component: './StudyTracker',
	},
	{
		path: '/products',
		name: 'Products',
		icon: 'AppstoreOutlined',
		component: './Products',
	},
	{
		path: '/orders',
		name: 'Orders',
		icon: 'ShoppingCartOutlined',
		component: './Orders',
	},
	// appointment booking menu group
	{
		name: 'Đặt lịch hẹn',
		path: '/appointment-booking',
		icon: 'CalendarOutlined',
		routes: [
			{
				path: '/appointment-booking/staff',
				name: 'Quản lý nhân viên',
				component: './AppointmentBooking/StaffManagement',
			},
			{
				path: '/appointment-booking/services',
				name: 'Quản lý dịch vụ',
				component: './AppointmentBooking/ServiceManagement',
			},
			{
				path: '/appointment-booking/book',
				name: 'Đặt lịch hẹn',
				component: './AppointmentBooking/Booking',
			},
			{
				path: '/appointment-booking/manage',
				name: 'Quản lý lịch hẹn',
				component: './AppointmentBooking/BookingManagement',
			},
			{
				path: '/appointment-booking/reviews',
				name: 'Đánh giá',
				component: './AppointmentBooking/Reviews',
			},
			{
				path: '/appointment-booking/reports',
				name: 'Thống kê',
				component: './AppointmentBooking/Reports',
			},
		],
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
