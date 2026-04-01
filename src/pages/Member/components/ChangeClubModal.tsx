import { Modal, Select, Button } from 'antd';
import { useState } from 'react';

interface ChangeClubModalProps {
	visible: boolean;
	selectedCount: number;
	clubOptions: any[];
	onConfirm: (clubId: string) => void;
	onCancel: () => void;
}

const ChangeClubModal: React.FC<ChangeClubModalProps> = ({
	visible,
	selectedCount,
	clubOptions,
	onConfirm,
	onCancel,
}) => {
	const [selectedClub, setSelectedClub] = useState<string | null>(null);

	const handleConfirm = () => {
		if (!selectedClub) {
			Modal.warn({ title: 'Cảnh báo', content: 'Vui lòng chọn câu lạc bộ đích' });
			return;
		}
		onConfirm(selectedClub);
		setSelectedClub(null);
	};

	return (
		<Modal
			title="Đổi câu lạc bộ"
			visible={visible}
			onCancel={() => {
				setSelectedClub(null);
				onCancel();
			}}
			footer={[
				<Button key="cancel" onClick={() => {
					setSelectedClub(null);
					onCancel();
				}}>
					Hủy
				</Button>,
				<Button
					key="confirm"
					type="primary"
					onClick={handleConfirm}
					disabled={!selectedClub}
				>
					Xác nhận
				</Button>,
			]}
		>
			<p>Bạn sắp đổi câu lạc bộ cho <strong>{selectedCount} thành viên</strong></p>
			<p>Vui lòng chọn câu lạc bộ đích:</p>
			<Select
				style={{ width: '100%' }}
				placeholder="Chọn câu lạc bộ đích"
				onChange={setSelectedClub}
				options={clubOptions}
			/>
		</Modal>
	);
};

export default ChangeClubModal;
