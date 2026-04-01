declare module Registration {
	export interface ActionHistory {
		_id?: string;
		action: string; // Approved, Rejected, Created, Edited
		timestamp?: string;
		adminName?: string;
		lyDo?: string; // reason for rejection
	}

	export interface IRecord {
		_id: string;
		hoTen: string;
		email: string;
		sdt: string;
		gioiTinh?: string;
		diaChi?: string;
		soTruong?: string;
		clb: string; // club id or name
		lyDoDangKy: string;
		trangThai: 'Pending' | 'Approved' | 'Rejected'; // status
		ghiChu?: string;
		history?: ActionHistory[];
		createdAt?: string;
		updatedAt?: string;
	}
}
