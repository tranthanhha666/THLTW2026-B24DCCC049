declare namespace VanBan {
  interface ISoVanBangAPI {
    id: string;
    nam: number;
    soDauTienVaoSo: number;
    soHieuVanBangTiepTheo: string;
    trangThai: string;
    ngayTao: string;
    ngayCapNhat: string;
  }

  interface IQuyetDinhAPI {
    id: string;
    soQD: string;
    ngayBanHanh: string;
    trichYeu: string;
    soVanBangId: string;
    tongSoSinhVien: number;
    trangThai: string;
    ngayTao: string;
    ngayCapNhat: string;
  }

  interface ITruongThongTinAPI {
    id: string;
    ten: string;
    kieuDuLieu: string;
    batBuoc: boolean;
    thuTu: number;
    ngayTao: string;
    ngayCapNhat: string;
  }

  interface IThongTinVanBangAPI {
    id: string;
    soVaoSo: number;
    soHieuVanBang: string;
    maSinhVien: string;
    hoTen: string;
    ngaySinh: string;
    quyetDinhId: string;
    soVanBangId: string;
    duLieuThem: Record<string, any>;
    trangThai: string;
    ngayTao: string;
    ngayCapNhat: string;
  }

  interface ITraCuuParams {
    soHieuVanBang?: string;
    soVaoSo?: number;
    maSinhVien?: string;
    hoTen?: string;
    ngaySinh?: string;
  }

  interface ITraCuuResult {
    data: IThongTinVanBangAPI[];
    total: number;
  }
}
