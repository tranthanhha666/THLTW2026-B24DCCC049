declare namespace VanBan {
  interface ISoVanBang {
    id: string;
    nam: number;
    soDauTienVaoSo: number;
    soHieuVanBangTiepTheo: string;
    trangThai: 'active' | 'inactive';
    ngayTao: Date;
    ngayCapNhat: Date;
  }

  interface IQuyetDinh {
    id: string;
    soQD: string;
    ngayBanHanh: Date;
    trichYeu: string;
    soVanBangId: string;
    tongSoSinhVien: number;
    trangThai: 'draft' | 'published' | 'closed';
    ngayTao: Date;
    ngayCapNhat: Date;
  }

  interface ITruongThongTin {
    id: string;
    ten: string;
    kieuDuLieu: 'string' | 'number' | 'date';
    batBuoc: boolean;
    thuTu: number;
    ngayTao: Date;
    ngayCapNhat: Date;
  }

  interface IThongTinVanBang {
    id: string;
    soVaoSo: number;
    soHieuVanBang: string;
    maSinhVien: string;
    hoTen: string;
    ngaySinh: Date;
    quyetDinhId: string;
    soVanBangId: string;
    duLieuThem: Record<string, any>;
    trangThai: 'draft' | 'completed';
    ngayTao: Date;
    ngayCapNhat: Date;
  }

  interface ITraCuuLog {
    id: string;
    quyetDinhId: string;
    ngayTraCuu: Date;
    thamSoTim: string;
  }

  interface IRecord {
    id: string;
    [key: string]: any;
  }
}
