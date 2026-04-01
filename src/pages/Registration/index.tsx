import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
	import { EyeOutlined, HistoryOutlined } from '@ant-design/icons';
	import { Button, Modal, Space, Tag, Tooltip } from 'antd';
import moment from 'moment';
import { useState } from 'react';
import { useModel } from 'umi';
import { getStatusColor, getStatusLabel } from '@/services/Registration';
	import RegistrationForm from './components/Form';
import ApproveRejectModal from './components/ApproveRejectModal';
import HistoryModal from './components/HistoryModal';

const RegistrationPage = () => {
	const {
		getModel,
		page,
		limit,
		handleEdit,
		danhSach,
		selectedIds,
		setSelectedIds,
		putManyModel,
	} = useModel('registration');

	const [approveModalVisible, setApproveModalVisible] = useState(false);
	const [rejectModalVisible, setRejectModalVisible] = useState(false);
	const [historyModalVisible, setHistoryModalVisible] = useState(false);
	const [selectedRecord, setSelectedRecord] = useState<Registration.IRecord | null>(null);
	const [rejectReason, setRejectReason] = useState('');

	const handleBulkApprove = () => {
		if (!selectedIds?.length) return;
		setApproveModalVisible(true);
	};

	const handleBulkReject = () => {
		if (!selectedIds?.length) return;
		setRejectModalVisible(true);
	};

	const handleApproveConfirm = async () => {
		if (!selectedIds?.length) return;
		try {
		const approvedIds = selectedIds.filter((id: string) => {
			const rec = danhSach?.find((r: Registration.IRecord) => r._id === id);
				return rec?.trangThai !== 'Approved';
			});

			if (approvedIds.length === 0) {
				Modal.info({ title: 'Thông báo', content: 'Không có đơn nào cần duyệt' });
				return;
			}

			await putManyModel(
				approvedIds,
				{
					trangThai: 'Approved',
				},
				getModel,
				false,
				false,
				`Duyệt thành công ${approvedIds.length} đơn`
			);
			setSelectedIds([]);
			setApproveModalVisible(false);
		} catch (err) {
			console.log(err);
		}
	};

	const handleRejectConfirm = async () => {
		if (!selectedIds?.length || !rejectReason.trim()) {
			Modal.warn({ title: 'Cảnh báo', content: 'Vui lòng nhập lý do từ chối' });
			return;
		}

		try {
		const rejectedIds = selectedIds.filter((id: string) => {
			const rec = danhSach?.find((r: Registration.IRecord) => r._id === id);
				return rec?.trangThai !== 'Rejected';
			});

			if (rejectedIds.length === 0) {
				Modal.info({ title: 'Thông báo', content: 'Không có đơn nào cần từ chối' });
				return;
			}

			await putManyModel(
				rejectedIds,
				{
					trangThai: 'Rejected',
					ghiChu: rejectReason,
				},
				getModel,
				false,
				false,
				`Từ chối thành công ${rejectedIds.length} đơn`
			);
			setSelectedIds([]);
			setRejectModalVisible(false);
			setRejectReason('');
		} catch (err) {
			console.log(err);
		}
	};

	const columns: IColumn<Registration.IRecord>[] = [
		{
			title: 'Họ tên',
			dataIndex: 'hoTen',
			width: 150,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Email',
			dataIndex: 'email',
			width: 180,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Số điện thoại',
			dataIndex: 'sdt',
			width: 120,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Giới tính',
			dataIndex: 'gioiTinh',
			width: 100,
			filterType: 'select',
			filterData: ['Nam', 'Nữ'],
			sortable: true,
		},
		{
			title: 'Địa chỉ',
			dataIndex: 'diaChi',
			width: 150,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Sở trường',
			dataIndex: 'soTruong',
			width: 120,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Câu lạc bộ',
			dataIndex: 'clb',
			width: 150,
			filterType: 'string',
			sortable: true,
		},
		{
			title: 'Trạng thái',
			dataIndex: 'trangThai',
			width: 100,
			align: 'center',
			filterType: 'select',
			filterData: ['Pending', 'Approved', 'Rejected'],
			render: (val) => <Tag color={getStatusColor(val)}>{getStatusLabel(val)}</Tag>,
		},
		{
			title: 'Ngày đăng ký',
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => moment(val).format('HH:mm DD/MM/YYYY'),
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 140,
			fixed: 'right',
			render: (record: Registration.IRecord) => (
				<>
					<Tooltip title="Xem chi tiết">
						<Button
							type="link"
							icon={<EyeOutlined />}
							onClick={() => {
								handleEdit(record);
							}}
						/>
					</Tooltip>
					<Tooltip title="Lịch sử">
						<Button
							type="link"
							icon={<HistoryOutlined />}
							onClick={() => {
								setSelectedRecord(record);
								setHistoryModalVisible(true);
							}}
						/>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<>
			<TableBase
				columns={columns}
				dependencies={[page, limit]}
				modelName="registration"
				title="Đơn đăng ký"
				Form={RegistrationForm}
				rowSelection={true}
				deleteMany={true}
				otherButtons={[
					selectedIds && selectedIds.length > 0 ? (
						<Space key="actions">
							<Button
								type="primary"
								onClick={handleBulkApprove}
								disabled={!selectedIds.length}
							>
								Duyệt {selectedIds.length} đơn
							</Button>
							<Button
								danger
								onClick={handleBulkReject}
								disabled={!selectedIds.length}
							>
								Từ chối {selectedIds.length} đơn
							</Button>
						</Space>
					) : null
				].filter(Boolean) as any}
			/>

			<ApproveRejectModal
				visible={approveModalVisible}
				actionType="approve"
				count={selectedIds?.length || 0}
				onConfirm={handleApproveConfirm}
				onCancel={() => setApproveModalVisible(false)}
			/>

			<ApproveRejectModal
				visible={rejectModalVisible}
				actionType="reject"
				count={selectedIds?.length || 0}
				showReasonField={true}
				reasonValue={rejectReason}
				onReasonChange={setRejectReason}
				onConfirm={handleRejectConfirm}
				onCancel={() => {
					setRejectModalVisible(false);
					setRejectReason('');
				}}
			/>

			<HistoryModal
				visible={historyModalVisible}
				record={selectedRecord}
				onClose={() => setHistoryModalVisible(false)}
			/>
		</>
	);
};

export default RegistrationPage;
