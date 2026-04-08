import React, { useState } from 'react';
import {
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Upload,
  Modal,
  message,
  Row,
  Col,
  Divider,
  Rate,
  Space,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import type { RcFile } from 'antd/es/upload/interface';
import { useDestinationService } from '@/services/Travel/destination';

interface DestinationFormProps {
  visible: boolean;
  loading: boolean;
  initialData?: Travel.IDestination;
  onSubmit: (data: Travel.IDestination) => void;
  onCancel: () => void;
}

const DestinationForm: React.FC<DestinationFormProps> = ({
  visible,
  loading,
  initialData,
  onSubmit,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const [imageUrl, setImageUrl] = useState<string | undefined>(initialData?.image);
  const [imageLoading, setImageLoading] = useState(false);
  const { uploadImage } = useDestinationService();

  const TYPE_OPTIONS = [
    { label: 'Biển', value: 'beach' },
    { label: 'Núi', value: 'mountain' },
    { label: 'Thành phố', value: 'city' },
    { label: 'Di tích lịch sử', value: 'historical' },
    { label: 'Khác', value: 'other' },
  ];

  const handleImageUpload = async (file: RcFile) => {
    setImageLoading(true);
    try {
      const response = await uploadImage(file);
      setImageUrl(response.url);
      message.success('Tải ảnh thành công');
    } catch (error) {
      message.error('Tải ảnh thất bại');
      console.error(error);
    } finally {
      setImageLoading(false);
    }
    return false; // Prevent default upload
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const data: Travel.IDestination = {
        id: initialData?.id || '',
        ...values,
        image: imageUrl,
      };
      onSubmit(data);
      form.resetFields();
      setImageUrl('');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Modal
      title={initialData ? 'Chỉnh sửa điểm đến' : 'Thêm điểm đến mới'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      confirmLoading={loading}
      width={800}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialData}
        scrollToFirstError
      >
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="name"
              label="Tên điểm đến"
              rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
            >
              <Input placeholder="Tên điểm đến" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="type"
              label="Loại hình"
              rules={[{ required: true, message: 'Vui lòng chọn loại hình' }]}
            >
              <Select options={TYPE_OPTIONS} placeholder="Chọn loại hình" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="description"
          label="Mô tả"
          rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
        >
          <Input.TextArea rows={3} placeholder="Mô tả chi tiết về điểm đến" />
        </Form.Item>

        <Form.Item
          name="address"
          label="Địa chỉ"
          rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
        >
          <Input placeholder="Địa chỉ" />
        </Form.Item>

        <Divider>Ảnh đại diện</Divider>
        <Form.Item>
          <Space>
            <Upload
              maxCount={1}
              beforeUpload={handleImageUpload}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />} loading={imageLoading}>
                Tải ảnh lên
              </Button>
            </Upload>
            {imageUrl && (
              <img
                src={imageUrl}
                alt="preview"
                style={{ height: '80px', borderRadius: '4px' }}
              />
            )}
          </Space>
        </Form.Item>

        <Divider>Thông tin tham quan</Divider>
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="viewingTime"
              label="Thời gian tham quan (phút)"
              rules={[{ required: true, message: 'Vui lòng nhập thời gian' }]}
            >
              <InputNumber min={0} placeholder="60" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="rating"
              label="Đánh giá (sao)"
              rules={[{ required: true, message: 'Vui lòng nhập đánh giá' }]}
            >
              <Rate value={initialData?.rating || 5} />
            </Form.Item>
          </Col>
        </Row>

        <Divider>Chi phí ước tính</Divider>
        <Row gutter={16}>
          <Col xs={24} sm={8}>
            <Form.Item
              name="priceFood"
              label="Ăn uống (VND)"
              rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
            >
              <InputNumber min={0} placeholder="100000" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8}>
            <Form.Item
              name="priceAccommodation"
              label="Lưu trú (VND)"
              rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
            >
              <InputNumber min={0} placeholder="500000" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={8}>
            <Form.Item
              name="priceTransport"
              label="Di chuyển (VND)"
              rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
            >
              <InputNumber min={0} placeholder="200000" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              name="latitude"
              label="Vĩ độ (tùy chọn)"
              rules={[{ type: 'number' }]}
            >
              <InputNumber placeholder="Vĩ độ" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={12}>
            <Form.Item
              name="longitude"
              label="Kinh độ (tùy chọn)"
              rules={[{ type: 'number' }]}
            >
              <InputNumber placeholder="Kinh độ" />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default DestinationForm;
