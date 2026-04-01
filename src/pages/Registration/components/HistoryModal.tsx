import { Drawer, Timeline, Tag } from 'antd';
import moment from 'moment';
import { getStatusColor, getStatusLabel } from '@/services/Registration';

interface HistoryModalProps {
	visible: boolean;
	record: Registration.IRecord | null;
	onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ visible, record, onClose }) => {
	return (
		<Drawer
			title="Lịch sử thao tác"
			placement="right"
			onClose={onClose}
			visible={visible}
			width={500}
		>
			{record ? (
				<div>
					<h3>📋 Thông tin đơn</h3>
					<p>
						<strong>Họ tên:</strong> {record.hoTen}
					</p>
					<p>
						<strong>Email:</strong> {record.email}
					</p>
					<p>
						<strong>Trạng thái:</strong>{' '}
						<Tag color={getStatusColor(record.trangThai)}>
							{getStatusLabel(record.trangThai)}
						</Tag>
					</p>

					<h3 style={{ marginTop: '24px' }}>📝 Lịch sử thao tác</h3>
					<Timeline>
						{record.history?.map((item, index) => (
							<Timeline.Item
								key={index}
								dot={
									<div
										style={{
											width: '12px',
											height: '12px',
											borderRadius: '50%',
											backgroundColor:
												item.action === 'Approved'
													? '#52c41a'
													: item.action === 'Rejected'
														? '#f5222d'
														: '#1890ff',
											marginTop: '4px',
										}}
									/>
								}
							>
								<p style={{ marginBottom: '4px' }}>
									<strong>{item.action}</strong> - {item.adminName}
								</p>
								<p style={{ marginBottom: '4px', color: '#666' }}>
									{moment(item.timestamp).format('HH:mm DD/MM/YYYY')}
								</p>
								{item.lyDo && <p style={{ color: '#f5222d' }}>Lý do: {item.lyDo}</p>}
							</Timeline.Item>
						))}
					</Timeline>
				</div>
			) : (
				<p>Không có dữ liệu</p>
			)}
		</Drawer>
	);
};

export default HistoryModal;
