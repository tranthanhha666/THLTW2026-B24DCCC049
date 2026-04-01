import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined, TeamOutlined } from '@ant-design/icons';
import { Button, Image, Popconfirm, Tooltip } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import Form from './components/Form';

const ClubPage = () => {
	const { getModel, page, limit, deleteModel, handleEdit, setRecord } = useModel('club.club');

	const columns: IColumn<Club.IRecord>[] = [
		{
			title: 'Ảnh đại diện',
			dataIndex: 'anhDaiDien',
			width: 100,
			align: 'center',
			render: (val) => (
				<Image
					width={80}
					height={80}
					src={val || 'https://via.placeholder.com/80'}
					style={{ objectFit: 'cover', borderRadius: '4px' }}
				/>
			),
		},
		{
			title: 'Tên câu lạc bộ',
			dataIndex: 'ten',
			width: 200,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Ngày thành lập',
			dataIndex: 'ngayThanhLap',
			width: 120,
			filterType: 'date',
			sortable: true,
			render: (val) => (val ? moment(val).format('DD/MM/YYYY') : '-'),
		},
		{
			title: 'Chủ nhiệm',
			dataIndex: 'chuNhiem',
			width: 150,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Hoạt động',
			dataIndex: 'hoatDong',
			width: 80,
			align: 'center',
			render: (val) => (val ? '✓ Có' : '✗ Không'),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 120,
			fixed: 'right',
			render: (record: Club.IRecord) => (
				<>
					<Tooltip title="Chỉnh sửa">
						<Button onClick={() => handleEdit(record)} type="link" icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title="Xem danh sách thành viên">
						<Button
							type="link"
							icon={<TeamOutlined />}
							onClick={() => {
								setRecord(record);
								// Navigate to members page or open modal
							}}
						/>
					</Tooltip>
					<Tooltip title="Xóa">
						<Popconfirm
							onConfirm={() => deleteModel(record._id, getModel)}
							title="Bạn có chắc chắn muốn xóa câu lạc bộ này?"
							placement="topLeft"
						>
							<Button danger type="link" icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit]}
			modelName="club.index"
			title="Câu lạc bộ"
			Form={Form}
		/>
	);
};

export default ClubPage;
