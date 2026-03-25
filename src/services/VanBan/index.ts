import axios from '@/utils/axios';
import { API_ENDPOINTS } from './constant';

export const soVanBangService = {
  // Lấy danh sách sổ văn bằng
  getList: (params?: any) =>
    axios.get(API_ENDPOINTS.SO_VAN_BANG, { params }),

  // Lấy chi tiết sổ văn bằng
  getDetail: (id: string) =>
    axios.get(`${API_ENDPOINTS.SO_VAN_BANG}/${id}`),

  // Tạo sổ văn bằng
  create: (data: Partial<VanBan.ISoVanBang>) =>
    axios.post(API_ENDPOINTS.SO_VAN_BANG, data),

  // Cập nhật sổ văn bằng
  update: (id: string, data: Partial<VanBan.ISoVanBang>) =>
    axios.put(`${API_ENDPOINTS.SO_VAN_BANG}/${id}`, data),

  // Xóa sổ văn bằng
  delete: (id: string) =>
    axios.delete(`${API_ENDPOINTS.SO_VAN_BANG}/${id}`),

  // Lấy sổ văn bằng hiện tại (năm hiện tại)
  getCurrent: () =>
    axios.get(`${API_ENDPOINTS.SO_VAN_BANG}/current`),
};

export const quyetDinhService = {
  // Lấy danh sách quyết định
  getList: (params?: any) =>
    axios.get(API_ENDPOINTS.QUYET_DINH, { params }),

  // Lấy chi tiết quyết định
  getDetail: (id: string) =>
    axios.get(`${API_ENDPOINTS.QUYET_DINH}/${id}`),

  // Tạo quyết định
  create: (data: Partial<VanBan.IQuyetDinh>) =>
    axios.post(API_ENDPOINTS.QUYET_DINH, data),

  // Cập nhật quyết định
  update: (id: string, data: Partial<VanBan.IQuyetDinh>) =>
    axios.put(`${API_ENDPOINTS.QUYET_DINH}/${id}`, data),

  // Xóa quyết định
  delete: (id: string) =>
    axios.delete(`${API_ENDPOINTS.QUYET_DINH}/${id}`),

  // Công bố quyết định
  publish: (id: string) =>
    axios.patch(`${API_ENDPOINTS.QUYET_DINH}/${id}/publish`),
};

export const truongThongTinService = {
  // Lấy danh sách trường thông tin
  getList: (params?: any) =>
    axios.get(API_ENDPOINTS.TRUONG_THONG_TIN, { params }),

  // Lấy chi tiết trường thông tin
  getDetail: (id: string) =>
    axios.get(`${API_ENDPOINTS.TRUONG_THONG_TIN}/${id}`),

  // Tạo trường thông tin
  create: (data: Partial<VanBan.ITruongThongTin>) =>
    axios.post(API_ENDPOINTS.TRUONG_THONG_TIN, data),

  // Cập nhật trường thông tin
  update: (id: string, data: Partial<VanBan.ITruongThongTin>) =>
    axios.put(`${API_ENDPOINTS.TRUONG_THONG_TIN}/${id}`, data),

  // Xóa trường thông tin
  delete: (id: string) =>
    axios.delete(`${API_ENDPOINTS.TRUONG_THONG_TIN}/${id}`),
};

export const thongTinVanBangService = {
  // Lấy danh sách thông tin văn bằng
  getList: (params?: any) =>
    axios.get(API_ENDPOINTS.THONG_TIN_VAN_BANG, { params }),

  // Lấy chi tiết thông tin văn bằng
  getDetail: (id: string) =>
    axios.get(`${API_ENDPOINTS.THONG_TIN_VAN_BANG}/${id}`),

  // Tạo thông tin văn bằng
  create: (data: Partial<VanBan.IThongTinVanBang>) =>
    axios.post(API_ENDPOINTS.THONG_TIN_VAN_BANG, data),

  // Cập nhật thông tin văn bằng
  update: (id: string, data: Partial<VanBan.IThongTinVanBang>) =>
    axios.put(`${API_ENDPOINTS.THONG_TIN_VAN_BANG}/${id}`, data),

  // Xóa thông tin văn bằng
  delete: (id: string) =>
    axios.delete(`${API_ENDPOINTS.THONG_TIN_VAN_BANG}/${id}`),

  // Nhập khẩu dữ liệu từ file
  import: (quyetDinhId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return axios.post(`${API_ENDPOINTS.THONG_TIN_VAN_BANG}/import/${quyetDinhId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Xuất dữ liệu
  export: (quyetDinhId?: string) =>
    axios.get(`${API_ENDPOINTS.THONG_TIN_VAN_BANG}/export`, {
      params: { quyetDinhId },
      responseType: 'blob',
    }),
};

export const traCuuService = {
  // Tra cứu thông tin văn bằng
  search: (params: any) =>
    axios.post(`${API_ENDPOINTS.TRA_CUU}/search`, params),

  // Lấy lịch sử tra cứu theo quyết định
  getSearchLog: (quyetDinhId: string) =>
    axios.get(`${API_ENDPOINTS.TRA_CUU}/log/${quyetDinhId}`),

  // Thống kê số lần tra cứu
  getSearchStats: () =>
    axios.get(`${API_ENDPOINTS.TRA_CUU}/stats`),
};
