import React from 'react';
import { Form, Input, Select, Button, message, InputNumber, Checkbox } from 'antd';
import { truongThongTinService } from '@/services/VanBan';

interface TruongThongTinFormProps {
  form: any;
  editingId: string | null;
  onSuccess: () => void;
}

const TruongThongTinForm: React.FC<TruongThongTinFormProps> = ({
  form,
  editingId,
  onSuccess,
}) => {
  const handleSubmit = async (values: any) => {
    try {
      if (editingId) {
        await truongThongTinService.update(editingId, values);
        message.success('Cập nhật thành công');
      } else {
        await truongThongTinService.create(values);
        message.success('Tạo thành công');
      }
      onSuccess();
    } catch (error) {
      message.error('Lỗi khi lưu dữ liệu');
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
    >
      <Form.Item
        name="ten"
        label="Tên Trường"
        rules={[{ required: true, message: 'Vui lòng nhập tên trường' }]}
      >
        <Input placeholder="Ví dụ: Điểm trung bình, Xếp hạng..." />
      </Form.Item>

      <Form.Item
        name="kieuDuLieu"
        label="Kiểu Dữ Liệu"
        rules={[{ required: true, message: 'Vui lòng chọn kiểu dữ liệu' }]}
      >
        <Select>
          <Select.Option value="string">Văn bản (String)</Select.Option>
          <Select.Option value="number">Số (Number)</Select.Option>
          <Select.Option value="date">Ngày (Date)</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="thuTu"
        label="Thứ Tự Hiển Thị"
        rules={[{ required: true, message: 'Vui lòng nhập thứ tự' }]}
      >
        <InputNumber min={1} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="batBuoc"
        valuePropName="checked"
        initialValue={false}
      >
        <Checkbox>Bắt buộc nhập</Checkbox>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {editingId ? 'Cập nhật' : 'Tạo'}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default TruongThongTinForm;
