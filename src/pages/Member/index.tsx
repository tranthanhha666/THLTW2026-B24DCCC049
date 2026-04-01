import { type IColumn } from '@/components/Table/typing';
import { Select, Button, Modal, Table } from 'antd';
import moment from 'moment';
import { useState, useEffect } from 'react';
import { useModel } from 'umi';
import ChangeClubModal from './components/ChangeClubModal';

const MemberPage = () => {
	const {
		getModel: getRegistrations,
		danhSach: registrations,
		selectedIds,
		setSelectedIds,
		putManyModel,
	} = useModel('registration');
	const { danhSach: clubs, getModel: getClubs } = useModel('club.club');
	const [filterClub, setFilterClub] = useState<string | null>(null);
	const [changeClubModalVisible, setChangeClubModalVisible] = useState(false);
	const [clubOptions, setClubOptions] = useState<any[]>([]);
	const [filteredData, setFilteredData] = useState<Registration.IRecord[]>([]);

	useEffect(() => {
		getRegistrations();
		getClubs();
	}, []);

	useEffect(() => {
		if (clubs && clubs.length > 0) {
			setClubOptions(clubs.map((c) => ({ label: c.ten, value: c._id })));
		}
	}, [clubs]);

	// Filter members by status = Approved and by selected club
	useEffect(() => {
		const filtered = (registrations || []).filter(
			(r) =>
				r.trangThai === 'Approved' &&
				(!filterClub || r.clb === filterClub)
		);
		setFilteredData(filtered);
	}, [registrations, filterClub]);

	const handleChangeClub = () => {
		if (!selectedIds?.length) {
			Modal.warn({ title: 'Cảnh báo', content: 'Vui lòng chọn ít nhất 1 thành viên' });
			return;
		}
		setChangeClubModalVisible(true);
	};

	const handleConfirmChangeClub = async (newClubId: string) => {
		if (!selectedIds?.length) return;

		try {
			await putManyModel(
				selectedIds,
				{ clb: newClubId },
				getRegistrations,
				false,
				false,
				`Đã chuyển ${selectedIds.length} thành viên sang CLB mới`
			);
			setSelectedIds([]);
			setChangeClubModalVisible(false);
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
			filterData: ['Nam', 'Nữ', 'Khác'],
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
			render: (val) => {
				const club = clubs?.find((c) => c._id === val);
				return club?.ten || val;
			},
		},
		{
			title: 'Ngày tham gia',
			dataIndex: 'createdAt',
			width: 120,
			align: 'center',
			filterType: 'datetime',
			sortable: true,
			render: (val) => moment(val).format('DD/MM/YYYY'),
		},
	];

	return (
		<>
			<div style={{ marginBottom: '16px', display: 'flex', gap: '8px', alignItems: 'center' }}>
				<span>Lọc theo CLB:</span>
				<Select
					style={{ width: '250px' }}
					placeholder="Chọn câu lạc bộ"
					allowClear
					options={[
						{ label: 'Tất cả', value: '' },
						...clubOptions,
					]}
					onChange={(val) => setFilterClub(val || null)}
				/>
				<span style={{ marginLeft: 'auto' }}>
					Tổng: <strong>{filteredData.length}</strong> thành viên
				</span>
			</div>

			<div style={{ marginBottom: '16px' }}>
				<h2>Quản lý thành viên</h2>
			</div>

			<div style={{ marginBottom: '16px' }}>
				{selectedIds && selectedIds.length > 0 ? (
					<Button
						key="change-club"
						type="primary"
						onClick={handleChangeClub}
						style={{ marginRight: '8px' }}
					>
						Đổi CLB cho {selectedIds.length} thành viên
					</Button>
				) : null}
			</div>

			<Table
				columns={columns}
				dataSource={filteredData}
				rowKey="_id"
				rowSelection={{
					selectedRowKeys: selectedIds || [],
					onChange: (keys) => setSelectedIds(keys as string[]),
				}}
				pagination={{
					pageSize: 10,
					total: filteredData.length,
				}}
			/>

			<ChangeClubModal
				visible={changeClubModalVisible}
				selectedCount={selectedIds?.length || 0}
				clubOptions={clubOptions}
				onConfirm={handleConfirmChangeClub}
				onCancel={() => setChangeClubModalVisible(false)}
			/>
		</>
	);
};

export default MemberPage;
