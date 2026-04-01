// Service types and utilities for Registration
export interface IHistoryLog {
	action: string;
	timestamp: string;
	adminName: string;
	lyDo?: string;
}

export const getStatusLabel = (status: string) => {
	const statusMap: Record<string, string> = {
		Pending: 'Chờ duyệt',
		Approved: 'Đã duyệt',
		Rejected: 'Từ chối',
	};
	return statusMap[status] || status;
};

export const getStatusColor = (status: string) => {
	const colorMap: Record<string, string> = {
		Pending: 'orange',
		Approved: 'green',
		Rejected: 'red',
	};
	return colorMap[status] || 'blue';
};
