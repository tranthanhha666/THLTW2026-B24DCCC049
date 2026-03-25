/**
 * Vietnamese locale for VanBan module
 * Add to your locales/vi-VN.ts
 */

export const vanBanLocale = {
  // Page titles
  'vanban.title': 'Quản lý Văn bằng',
  'vanban.admin.title': 'Quản lý & Cấu hình Văn bằng',
  'vanban.search.title': 'Tra cứu Thông tin Văn bằng',

  // Menu items
  'vanban.menu.management': 'Quản lý Sổ & Quyết Định',
  'vanban.menu.config': 'Cấu hình Trường Thông Tin',
  'vanban.menu.certificate': 'Quản lý Văn Bằng',
  'vanban.menu.search': 'Tra cứu Văn bằng',

  // Certificate Register (Sổ Văn Bằng)
  'vanban.sovanbang.title': 'Sổ Văn Bằng',
  'vanban.sovanbang.add': 'Tạo sổ văn bằng',
  'vanban.sovanbang.edit': 'Cập nhật sổ văn bằng',
  'vanban.sovanbang.year': 'Năm',
  'vanban.sovanbang.firstNumber': 'Số đầu tiên vào sổ',
  'vanban.sovanbang.nextNumber': 'Số hiệu văn bằng tiếp theo',
  'vanban.sovanbang.status': 'Trạng thái',
  'vanban.sovanbang.status.active': 'Đang sử dụng',
  'vanban.sovanbang.status.inactive': 'Không sử dụng',

  // Graduate Decision (Quyết Định)
  'vanban.quyetdinh.title': 'Quyết Định Tốt Nghiệp',
  'vanban.quyetdinh.add': 'Tạo quyết định',
  'vanban.quyetdinh.edit': 'Cập nhật quyết định',
  'vanban.quyetdinh.number': 'Số Quyết Định',
  'vanban.quyetdinh.date': 'Ngày Ban Hành',
  'vanban.quyetdinh.excerpt': 'Trích Yếu',
  'vanban.quyetdinh.register': 'Sổ Văn Bằng',
  'vanban.quyetdinh.totalStudents': 'Tổng Số Sinh Viên',
  'vanban.quyetdinh.status': 'Trạng thái',
  'vanban.quyetdinh.status.draft': 'Nháp',
  'vanban.quyetdinh.status.published': 'Công bố',
  'vanban.quyetdinh.status.closed': 'Đóng',

  // Form Field Configuration (Cấu hình trường)
  'vanban.truong.title': 'Cấu Hình Trường Thông Tin Văn Bằng',
  'vanban.truong.add': 'Thêm Trường Thông Tin',
  'vanban.truong.edit': 'Cập nhật Trường Thông Tin',
  'vanban.truong.name': 'Tên Trường',
  'vanban.truong.dataType': 'Kiểu Dữ Liệu',
  'vanban.truong.dataType.string': 'Văn bản (String)',
  'vanban.truong.dataType.number': 'Số (Number)',
  'vanban.truong.dataType.date': 'Ngày (Date)',
  'vanban.truong.required': 'Bắt buộc',
  'vanban.truong.order': 'Thứ Tự Hiển Thị',
  'vanban.truong.required.yes': 'Có',
  'vanban.truong.required.no': 'Không',

  // Certificate Information (Thông tin văn bằng)
  'vanban.thongtin.title': 'Quản Lý Thông Tin Văn Bằng',
  'vanban.thongtin.add': 'Thêm Văn Bằng',
  'vanban.thongtin.edit': 'Cập nhật Văn Bằng',
  'vanban.thongtin.filter': 'Lọc theo quyết định:',
  'vanban.thongtin.number': 'Số vào sổ',
  'vanban.thongtin.certificateId': 'Số hiệu văn bằng',
  'vanban.thongtin.studentId': 'Mã Sinh Viên',
  'vanban.thongtin.fullName': 'Họ Tên',
  'vanban.thongtin.dateOfBirth': 'Ngày Sinh',
  'vanban.thongtin.basicInfo': 'Thông tin cơ bản',
  'vanban.thongtin.additionalInfo': 'Thông tin bổ sung',
  'vanban.thongtin.status': 'Trạng thái',
  'vanban.thongtin.status.draft': 'Nháp',
  'vanban.thongtin.status.completed': 'Hoàn thành',

  // Search (Tra cứu)
  'vanban.search.instruction': 'Nhập ít nhất 2 tham số để tìm kiếm thông tin văn bằng',
  'vanban.search.certificateId': 'Số Hiệu Văn Bằng',
  'vanban.search.registerNumber': 'Số Vào Sổ',
  'vanban.search.studentId': 'Mã Sinh Viên',
  'vanban.search.fullName': 'Họ Tên',
  'vanban.search.dateOfBirth': 'Ngày Sinh',
  'vanban.search.button': 'Tìm Kiếm',
  'vanban.search.result': 'Kết Quả Tìm Kiếm',
  'vanban.search.noResult': 'Không có kết quả phù hợp',
  'vanban.search.viewDetails': 'Xem Chi Tiết',
  'vanban.search.details.title': 'Chi Tiết Văn Bằng',
  'vanban.search.details.issuedDate': 'Ngày Cấp',
  'vanban.search.stats.totalSearches': 'Tổng lượt tra cứu',
  'vanban.search.stats.resultCount': 'Kết quả tìm được',
  'vanban.search.stats.lastUpdated': 'Ngày cập nhật',

  // Common actions
  'vanban.action.create': 'Tạo',
  'vanban.action.update': 'Cập nhật',
  'vanban.action.edit': 'Chỉnh sửa',
  'vanban.action.delete': 'Xóa',
  'vanban.action.search': 'Tìm kiếm',
  'vanban.action.export': 'Xuất',
  'vanban.action.import': 'Nhập',
  'vanban.action.publish': 'Công bố',

  // Common messages
  'vanban.message.createSuccess': 'Tạo thành công',
  'vanban.message.updateSuccess': 'Cập nhật thành công',
  'vanban.message.deleteSuccess': 'Xóa thành công',
  'vanban.message.createError': 'Lỗi khi tạo',
  'vanban.message.updateError': 'Lỗi khi cập nhật',
  'vanban.message.deleteError': 'Lỗi khi xóa',
  'vanban.message.loadError': 'Lỗi khi tải dữ liệu',
  'vanban.message.searchError': 'Lỗi khi tìm kiếm',
  'vanban.message.exportError': 'Lỗi khi xuất dữ liệu',
  'vanban.message.minimumSearch': 'Vui lòng nhập ít nhất 2 tham số tìm kiếm',
  'vanban.message.deleteConfirm': 'Bạn có chắc chắn muốn xóa?',

  // Validation
  'vanban.validate.required': 'Vui lòng nhập {name}',
  'vanban.validate.selectRequired': 'Vui lòng chọn {name}',
  'vanban.validate.min': '{name} phải lớn hơn {min}',
  'vanban.validate.max': '{name} phải nhỏ hơn {max}',
  'vanban.validate.dateRange': 'Ngày kết thúc phải sau ngày bắt đầu',
};

export default vanBanLocale;
