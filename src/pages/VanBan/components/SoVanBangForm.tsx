import React from 'react';
import { Form, InputNumber, Select, Button, message } from 'antd';
import { soVanBangService } from '@/services/VanBan';

interface SoVanBangFormProps {
  form: any;
  editingId: string | null;
  onSuccess: () => void;
}

const SoVanBangForm: React.FC<SoVanBangFormProps> = ({ form, editingId, onSuccess }) => {
  const handleSubmit = async (values: any) => {
    try {
      if (editingId) {
        await soVanBangService.update(editingId, values);
        message.success('Cập nhật thành công');
      } else {
        await soVanBangService.create(values);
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
        name="nam"
        label="Năm"
        rules={[{ required: true, message: 'Vui lòng nhập năm' }]}
      >
        <InputNumber min={2000} max={2100} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="soDauTienVaoSo"
        label="Số đầu tiên vào sổ"
        rules={[{ required: true, message: 'Vui lòng nhập số đầu tiên' }]}
      >
        <InputNumber min={1} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="trangThai"
        label="Trạng thái"
        initialValue="active"
      >
        <Select>
          <Select.Option value="active">Đang sử dụng</Select.Option>
          <Select.Option value="inactive">Không sử dụng</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          {editingId ? 'Cập nhật' : 'Tạo'}
        </Button>
      </Form.Item>
    </Form>
  );
};

export default SoVanBangForm;
