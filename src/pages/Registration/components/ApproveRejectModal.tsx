import { Modal, Input, Button } from 'antd';

interface ApproveRejectModalProps {
	visible: boolean;
	actionType: 'approve' | 'reject';
	count: number;
	showReasonField?: boolean;
	reasonValue?: string;
	onReasonChange?: (value: string) => void;
	onConfirm: () => void;
	onCancel: () => void;
}

const ApproveRejectModal: React.FC<ApproveRejectModalProps> = ({
	visible,
	actionType,
	count,
	showReasonField,
	reasonValue,
	onReasonChange,
	onConfirm,
	onCancel,
}) => {
	const isApprove = actionType === 'approve';
	const title = isApprove ? 'Xác nhận duyệt' : 'Xác nhận từ chối';
	const message = isApprove
		? `Bạn có chắc chắn muốn duyệt ${count} đơn đăng ký?`
		: `Bạn có chắc chắn muốn từ chối ${count} đơn đăng ký?`;

	return (
		<Modal
			title={title}
			visible={visible}
			onCancel={onCancel}
			footer={[
				<Button key="cancel" onClick={onCancel}>
					Hủy
				</Button>,
			<Button
				key="confirm"
				type={isApprove ? 'primary' : 'default'}
				danger={!isApprove}
				onClick={onConfirm}
			>
					{isApprove ? 'Duyệt' : 'Từ chối'}
				</Button>,
			]}
		>
			<p>{message}</p>
			{showReasonField && !isApprove && (
				<div style={{ marginTop: '16px' }}>
					<label>Lý do từ chối (bắt buộc):</label>
					<Input.TextArea
						placeholder="Nhập lý do từ chối"
						value={reasonValue}
						onChange={(e) => onReasonChange?.(e.target.value)}
						rows={3}
						style={{ marginTop: '8px' }}
					/>
				</div>
			)}
		</Modal>
	);
};

export default ApproveRejectModal;
