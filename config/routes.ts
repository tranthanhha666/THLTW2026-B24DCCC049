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

	// BLOG SECTION
	{
		path: '/blog',
		name: 'Blog',
		icon: 'FileTextOutlined',
		routes: [
			{
				path: '/blog',
				exact: true,
				name: 'Blog Posts',
				component: './Blog',
			},
			{
				path: '/blog/:id',
				exact: true,
				name: 'Post Detail',
				component: './Blog/Detail',
				hideInMenu: true,
			},
			{
				path: '/blog-about',
				exact: true,
				name: 'About',
				component: './Blog/About',
				hideInMenu: false,
			},
			{
				path: '/blog-manage',
				exact: true,
				name: 'Manage Posts',
				component: './Blog/Manage',
				hideInMenu: false,
			},
			{
				path: '/blog-tag-manage',
				exact: true,
				name: 'Manage Tags',
				component: './Blog/TagManage',
				hideInMenu: false,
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

	// TASK MANAGER SECTION
	{
		path: '/task-manager',
		name: 'Task Manager',
		icon: 'CheckSquareOutlined',
		routes: [
			{
				path: '/task-manager',
				exact: true,
				name: 'Dashboard',
				component: './TaskManager/Dashboard',
			},
			{
				path: '/task-manager/kanban',
				exact: true,
				name: 'Kanban Board',
				component: './TaskManager/Kanban',
			},
			{
				path: '/task-manager/tasks',
				exact: true,
				name: 'Task List',
				component: './TaskManager/TaskList',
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
