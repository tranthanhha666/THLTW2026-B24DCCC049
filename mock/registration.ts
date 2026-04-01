import { Request, Response } from 'express';

const registrations: Registration.IRecord[] = [
	{
		_id: '1',
		hoTen: 'Nguyễn Văn A',
		email: 'nguyenvana@email.com',
		sdt: '0901234567',
		gioiTinh: 'Nam',
		diaChi: 'Hà Nội',
		soTruong: 'Lập trình',
		clb: '1',
		lyDoDangKy: 'Muốn học lập trình để phát triển sự nghiệp',
		trangThai: 'Approved',
		ghiChu: 'Thành viên tích cực',
		history: [
			{
				_id: 'h1',
				action: 'Created',
				timestamp: '2024-03-01T10:00:00Z',
				adminName: 'System',
			},
			{
				_id: 'h2',
				action: 'Approved',
				timestamp: '2024-03-02T14:30:00Z',
				adminName: 'Admin Trần',
			},
		],
	},
	{
		_id: '2',
		hoTen: 'Trần Thị B',
		email: 'tranthib@email.com',
		sdt: '0912345678',
		gioiTinh: 'Nữ',
		diaChi: 'Hồ Chí Minh',
		soTruong: 'Thiết kế',
		clb: '2',
		lyDoDangKy: 'Passion với thiết kế đồ họa',
		trangThai: 'Pending',
		history: [
			{
				_id: 'h3',
				action: 'Created',
				timestamp: '2024-03-05T09:00:00Z',
				adminName: 'System',
			},
		],
	},
	{
		_id: '3',
		hoTen: 'Lê Văn C',
		email: 'levanc@email.com',
		sdt: '0923456789',
		gioiTinh: 'Nam',
		diaChi: 'Đà Nẵng',
		soTruong: 'Tiếng Anh',
		clb: '3',
		lyDoDangKy: 'Muốn cải thiện tiếng Anh',
		trangThai: 'Rejected',
		ghiChu: 'Chưa đủ điều kiện',
		history: [
			{
				_id: 'h4',
				action: 'Created',
				timestamp: '2024-03-07T11:00:00Z',
				adminName: 'System',
			},
			{
				_id: 'h5',
				action: 'Rejected',
				timestamp: '2024-03-08T16:45:00Z',
				adminName: 'Admin Nguyễn',
				lyDo: 'Chưa đủ điều kiện',
			},
		],
	},
	{
		_id: '4',
		hoTen: 'Phạm Minh D',
		email: 'phamminhuyd@email.com',
		sdt: '0934567890',
		gioiTinh: 'Nam',
		diaChi: 'Hải Phòng',
		soTruong: 'Bóng đá',
		clb: '4',
		lyDoDangKy: 'Yêu thích bóng đá',
		trangThai: 'Pending',
		history: [
			{
				_id: 'h6',
				action: 'Created',
				timestamp: '2024-03-10T13:20:00Z',
				adminName: 'System',
			},
		],
	},
];

export default {
	'GET /slink/dang-ky/page': (req: Request, res: Response) => {
		const { page = 1, limit = 10 } = req.query;
		const pageNum = Number(page);
		const limitNum = Number(limit);
		const startIndex = (pageNum - 1) * limitNum;
		const endIndex = startIndex + limitNum;
		const result = registrations.slice(startIndex, endIndex);

		res.send({
			data: {
				result,
				total: registrations.length,
			},
			success: true,
		});
	},

	'GET /slink/dang-ky/all': (req: Request, res: Response) => {
		res.send({
			data: registrations,
			success: true,
		});
	},

	'GET /slink/dang-ky/:id': (req: Request, res: Response) => {
		const { id } = req.params;
		const registration = registrations.find((r) => r._id === id);
		if (registration) {
			res.send({
				data: registration,
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Registration not found',
				success: false,
			});
		}
	},

	'POST /slink/dang-ky': (req: Request, res: Response) => {
		const newRegistration: Registration.IRecord = {
			_id: String(registrations.length + 1),
			...req.body,
			trangThai: 'Pending',
			history: [
				{
					_id: 'h' + Date.now(),
					action: 'Created',
					timestamp: new Date().toISOString(),
					adminName: 'System',
				},
			],
			createdAt: new Date().toISOString(),
		};
		registrations.push(newRegistration);
		res.send({
			data: newRegistration,
			success: true,
		});
	},

	'PUT /slink/dang-ky/:id': (req: Request, res: Response) => {
		const { id } = req.params;
		const index = registrations.findIndex((r) => r._id === id);
		if (index !== -1) {
			registrations[index] = {
				...registrations[index],
				...req.body,
				updatedAt: new Date().toISOString(),
			};
			res.send({
				data: registrations[index],
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Registration not found',
				success: false,
			});
		}
	},

	'POST /slink/dang-ky/:id/approve': (req: Request, res: Response) => {
		const { id } = req.params;
		const { adminName } = req.body;
		const index = registrations.findIndex((r) => r._id === id);
		if (index !== -1) {
			registrations[index].trangThai = 'Approved';
			registrations[index].history = registrations[index].history || [];
			registrations[index].history?.push({
				_id: 'h' + Date.now(),
				action: 'Approved',
				timestamp: new Date().toISOString(),
				adminName: adminName || 'Admin',
			});
			res.send({
				data: registrations[index],
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Registration not found',
				success: false,
			});
		}
	},

	'POST /slink/dang-ky/:id/reject': (req: Request, res: Response) => {
		const { id } = req.params;
		const { lyDo, adminName } = req.body;
		const index = registrations.findIndex((r) => r._id === id);
		if (index !== -1) {
			registrations[index].trangThai = 'Rejected';
			registrations[index].ghiChu = lyDo;
			registrations[index].history = registrations[index].history || [];
			registrations[index].history?.push({
				_id: 'h' + Date.now(),
				action: 'Rejected',
				timestamp: new Date().toISOString(),
				adminName: adminName || 'Admin',
				lyDo,
			});
			res.send({
				data: registrations[index],
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Registration not found',
				success: false,
			});
		}
	},

	'POST /slink/dang-ky/approve-many': (req: Request, res: Response) => {
		const { ids, adminName } = req.body;
		ids.forEach((id: string) => {
			const index = registrations.findIndex((r) => r._id === id);
			if (index !== -1) {
				registrations[index].trangThai = 'Approved';
				registrations[index].history = registrations[index].history || [];
				registrations[index].history?.push({
					_id: 'h' + Date.now(),
					action: 'Approved',
					timestamp: new Date().toISOString(),
					adminName: adminName || 'Admin',
				});
			}
		});
		res.send({
			data: { approvedCount: ids.length },
			success: true,
		});
	},

	'POST /slink/dang-ky/reject-many': (req: Request, res: Response) => {
		const { ids, lyDo, adminName } = req.body;
		ids.forEach((id: string) => {
			const index = registrations.findIndex((r) => r._id === id);
			if (index !== -1) {
				registrations[index].trangThai = 'Rejected';
				registrations[index].ghiChu = lyDo;
				registrations[index].history = registrations[index].history || [];
				registrations[index].history?.push({
					_id: 'h' + Date.now(),
					action: 'Rejected',
					timestamp: new Date().toISOString(),
					adminName: adminName || 'Admin',
					lyDo,
				});
			}
		});
		res.send({
			data: { rejectedCount: ids.length },
			success: true,
		});
	},

	// Delete registration
	'DELETE /slink/dang-ky/:id': (req: Request, res: Response) => {
		const { id } = req.params;
		const index = registrations.findIndex((r) => r._id === id);
		if (index !== -1) {
			registrations.splice(index, 1);
			res.send({
				data: { message: 'Registration deleted' },
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Registration not found',
				success: false,
			});
		}
	},

	'DELETE /slink/dang-ky': (req: Request, res: Response) => {
		const { ids } = req.body;
		const deletedIds = ids.filter((id: string) => {
			const index = registrations.findIndex((r) => r._id === id);
			if (index !== -1) {
				registrations.splice(index, 1);
				return true;
			}
			return false;
		});
		res.send({
			data: { deletedIds },
			success: true,
		});
	},
};
