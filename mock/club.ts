import { Request, Response } from 'express';

const clubs: Club.IRecord[] = [
	{
		_id: '1',
		ten: 'CLB Lập trình',
		anhDaiDien: 'https://via.placeholder.com/150?text=Programming',
		ngayThanhLap: '2023-01-15',
		moTa: '<p>Câu lạc bộ dành cho những người yêu thích lập trình và phát triển phần mềm</p>',
		chuNhiem: 'Trần Văn A',
		hoatDong: true,
	},
	{
		_id: '2',
		ten: 'CLB Thiết kế Đồ họa',
		anhDaiDien: 'https://via.placeholder.com/150?text=Design',
		ngayThanhLap: '2023-02-20',
		moTa: '<p>Nơi hội tụ những nhà thiết kế tài năng</p>',
		chuNhiem: 'Nguyễn Thị B',
		hoatDong: true,
	},
	{
		_id: '3',
		ten: 'CLB Tiếng Anh',
		anhDaiDien: 'https://via.placeholder.com/150?text=English',
		ngayThanhLap: '2023-03-10',
		moTa: '<p>Cải thiện kỹ năng tiếng Anh qua các hoạt động vui nhộn</p>',
		chuNhiem: 'Lê Văn C',
		hoatDong: true,
	},
	{
		_id: '4',
		ten: 'CLB Bóng đá',
		anhDaiDien: 'https://via.placeholder.com/150?text=Football',
		ngayThanhLap: '2023-04-05',
		moTa: '<p>Đội bóng đá của sinh viên với mục đích rèn luyện và giải trí</p>',
		chuNhiem: 'Phạm Minh D',
		hoatDong: false,
	},
];

export default {
	'GET /slink/clb/page': (req: Request, res: Response) => {
		const { page = 1, limit = 10 } = req.query;
		const pageNum = Number(page);
		const limitNum = Number(limit);
		const startIndex = (pageNum - 1) * limitNum;
		const endIndex = startIndex + limitNum;
		const result = clubs.slice(startIndex, endIndex);

		res.send({
			data: {
				result,
				total: clubs.length,
			},
			success: true,
		});
	},

	'GET /slink/clb/all': (req: Request, res: Response) => {
		res.send({
			data: clubs,
			success: true,
		});
	},

	'GET /slink/clb/:id': (req: Request, res: Response) => {
		const { id } = req.params;
		const club = clubs.find((c) => c._id === id);
		if (club) {
			res.send({
				data: club,
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Club not found',
				success: false,
			});
		}
	},

	'POST /slink/clb': (req: Request, res: Response) => {
		const newClub: Club.IRecord = {
			_id: String(clubs.length + 1),
			...req.body,
			createdAt: new Date().toISOString(),
		};
		clubs.push(newClub);
		res.send({
			data: newClub,
			success: true,
		});
	},

	'PUT /slink/clb/:id': (req: Request, res: Response) => {
		const { id } = req.params;
		const index = clubs.findIndex((c) => c._id === id);
		if (index !== -1) {
			clubs[index] = {
				...clubs[index],
				...req.body,
				updatedAt: new Date().toISOString(),
			};
			res.send({
				data: clubs[index],
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Club not found',
				success: false,
			});
		}
	},

	'DELETE /slink/clb/:id': (req: Request, res: Response) => {
		const { id } = req.params;
		const index = clubs.findIndex((c) => c._id === id);
		if (index !== -1) {
			clubs.splice(index, 1);
			res.send({
				data: { message: 'Club deleted' },
				success: true,
			});
		} else {
			res.status(404).send({
				errorMessage: 'Club not found',
				success: false,
			});
		}
	},

	'DELETE /slink/clb': (req: Request, res: Response) => {
		const { ids } = req.body;
		const deletedIds = ids.filter((id: string) => {
			const index = clubs.findIndex((c) => c._id === id);
			if (index !== -1) {
				clubs.splice(index, 1);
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
