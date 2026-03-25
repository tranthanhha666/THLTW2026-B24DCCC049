import React from 'react';
import {
  Form,
  Input,
  Button,
  message,
  DatePicker,
  Select,
  Row,
  Col,
  InputNumber,
} from 'antd';
import { thongTinVanBangService } from '@/services/VanBan';

interface ThongTinVanBangFormProps {
  form: any;
  editingId: string | null;
  selectedQuyetDinh?: string;
  truongList: any[];
  quyetDinhList: any[];
  onSuccess: () => void;
}

const ThongTinVanBangForm: React.FC<ThongTinVanBangFormProps> = ({
  form,
  editingId,
  selectedQuyetDinh,
  truongList,
  quyetDinhList,
  onSuccess,
}) => {
  const handleSubmit = async (values: any) => {
    try {
      // Validate at least some custom fields are filled
      const requiredFields = truongList.filter((t: any) => t.batBuoc);
      const hasAllRequired = requiredFields.every((field: any) => values.duLieuThem?.[field.id]);

      if (!hasAllRequired && requiredFields.length > 0) {
        message.error('Vui lòng điền tất cả các trường bắt buộc');
        return;
      }

      const submitData = {
        ...values,
        ngaySinh: values.ngaySinh?.toISOString(),
        duLieuThem: values.duLieuThem || {},
      };

      if (editingId) {
        await thongTinVanBangService.update(editingId, submitData);
        message.success('Cập nhật thành công');
      } else {
        await thongTinVanBangService.create(submitData);
        message.success('Thêm thành công');
      }
      onSuccess();
    } catch (error: any) {
      message.error(error?.response?.data?.message || 'Lỗi khi lưu dữ liệu');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
    >
      {/* Thông tin cơ bản */}
      <h3>Thông tin cơ bản</h3>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="quyetDinhId"
            label="Quyết Định"
            rules={[{ required: true, message: 'Vui lòng chọn quyết định' }]}
            initialValue={selectedQuyetDinh}
          >
            <Select
              disabled={!!selectedQuyetDinh}
              placeholder="Chọn quyết định"
              options={quyetDinhList.map((item: any) => ({
                value: item.id,
                label: `${item.soQD}`,
              }))}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="maSinhVien"
            label="Mã Sinh Viên"
            rules={[{ required: true, message: 'Vui lòng nhập mã sinh viên' }]}
          >
            <Input placeholder="MSV" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="hoTen"
            label="Họ Tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
          >
            <Input placeholder="Họ và tên" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="ngaySinh"
            label="Ngày Sinh"
            rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            name="soHieuVanBang"
            label="Số Hiệu Văn Bằng"
            rules={[{ required: true, message: 'Vui lòng nhập số hiệu văn bằng' }]}
          >
            <Input placeholder="Tự động sinh nếu để trống" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            name="soVaoSo"
            label="Số Vào Sổ"
            rules={[{ required: true, message: 'Vui lòng nhập số vào sổ' }]}
          >
            <InputNumber
              disabled={!!editingId}
              placeholder="Tự động tăng nếu để trống"
              style={{ width: '100%' }}
            />
          </Form.Item>
        </Col>
      </Row>

      {/* Thông tin bổ sung */}
      {truongList.length > 0 && (
        <>
          <h3 style={{ marginTop: 20 }}>Thông tin bổ sung</h3>
          <Row gutter={16}>
            {truongList
              .sort((a: any, b: any) => a.thuTu - b.thuTu)
              .map((truong: any) => {
                const fieldName = ['duLieuThem', truong.id];
                const isRequired = truong.batBuoc;

                return (
                  <Col key={truong.id} span={12}>
                    {truong.kieuDuLieu === 'string' && (
                      <Form.Item
                        name={fieldName}
                        label={truong.ten}
                        rules={
                          isRequired ? [{ required: true, message: `Vui lòng nhập ${truong.ten}` }] : []
                        }
                      >
                        <Input placeholder={truong.ten} />
                      </Form.Item>
                    )}
                    {truong.kieuDuLieu === 'number' && (
                      <Form.Item
                        name={fieldName}
                        label={truong.ten}
                        rules={
                          isRequired ? [{ required: true, message: `Vui lòng nhập ${truong.ten}` }] : []
                        }
                      >
                        <InputNumber style={{ width: '100%' }} placeholder={truong.ten} />
                      </Form.Item>
                    )}
                    {truong.kieuDuLieu === 'date' && (
                      <Form.Item
                        name={fieldName}
                        label={truong.ten}
                        rules={
                          isRequired ? [{ required: true, message: `Vui lòng chọn ${truong.ten}` }] : []
                        }
                      >
                        <DatePicker style={{ width: '100%' }} />
                      </Form.Item>
                    )}
                  </Col>
                );
              })}
          </Row>
        </>
      )}

      <Form.Item style={{ marginTop: 20 }}>
        <Button type="primary" htmlType="submit" block>
          {editingId ? 'Cập nhật' : 'Thêm'}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default ThongTinVanBangForm;
