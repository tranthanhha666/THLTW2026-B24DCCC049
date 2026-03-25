import React, { useEffect } from 'react';
import { Form, Input, Button, message, DatePicker, Select, InputNumber } from 'antd';
import { quyetDinhService, soVanBangService } from '@/services/VanBan';
import dayjs from 'dayjs';

interface QueyetDinhFormProps {
  editingId: string | null;
  onSuccess: () => void;
}

const QueyetDinhForm: React.FC<QueyetDinhFormProps> = ({ editingId, onSuccess }) => {
  const [form] = Form.useForm();
  const [soVanBangList, setSoVanBangList] = React.useState([]);

  useEffect(() => {
    loadSoVanBang();
    if (editingId) {
      loadDetail();
    }
  }, [editingId]);

  const loadSoVanBang = async () => {
    try {
      const res = await soVanBangService.getList();
      setSoVanBangList(
        res.data?.data?.map((item: any) => ({
          label: `Năm ${item.nam}`,
          value: item.id,
        })) || []
      );
    } catch (error) {
      message.error('Lỗi khi tải danh sách sổ văn bằng');
    }
  };

  const loadDetail = async () => {
    try {
      const res = await quyetDinhService.getDetail(editingId!);
      form.setFieldsValue({
        ...res.data?.data,
        ngayBanHanh: dayjs(res.data?.data?.ngayBanHanh),
      });
    } catch (error) {
      message.error('Lỗi khi tải chi tiết quyết định');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      const data = {
        ...values,
        ngayBanHanh: values.ngayBanHanh?.toISOString(),
      };

      if (editingId) {
        await quyetDinhService.update(editingId, data);
        message.success('Cập nhật thành công');
      } else {
        await quyetDinhService.create(data);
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
        name="soVanBangId"
        label="Sổ Văn Bằng"
        rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
      >
        <Select placeholder="Chọn sổ văn bằng" options={soVanBangList} />
      </Form.Item>

      <Form.Item
        name="soQD"
        label="Số Quyết Định"
        rules={[{ required: true, message: 'Vui lòng nhập số quyết định' }]}
      >
        <Input />
      </Form.Item>

      <Form.Item
        name="ngayBanHanh"
        label="Ngày Ban Hành"
        rules={[{ required: true, message: 'Vui lòng chọn ngày ban hành' }]}
      >
        <DatePicker style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="trichYeu"
        label="Trích Yếu"
        rules={[{ required: true, message: 'Vui lòng nhập trích yếu' }]}
      >
        <Input.TextArea rows={3} />
      </Form.Item>

      <Form.Item
        name="tongSoSinhVien"
        label="Tổng Số Sinh Viên"
        rules={[{ required: true, message: 'Vui lòng nhập tổng số sinh viên' }]}
      >
        <InputNumber min={0} style={{ width: '100%' }} />
      </Form.Item>

      <Form.Item
        name="trangThai"
        label="Trạng thái"
        initialValue="draft"
      >
        <Select>
          <Select.Option value="draft">Nháp</Select.Option>
          <Select.Option value="published">Công bố</Select.Option>
          <Select.Option value="closed">Đóng</Select.Option>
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

export default QueyetDinhForm;
