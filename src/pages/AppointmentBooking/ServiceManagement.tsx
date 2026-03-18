import { Table, Button, Space, Modal, Form, Input, InputNumber, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useState } from 'react';
import { Service } from '@/types';

const ServiceManagement: React.FC = () => {
  const { services, setServices } = useModel('store');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [form] = Form.useForm();

  const showModal = (service?: Service) => {
    setEditingService(service || null);
    if (service) {
      form.setFieldsValue(service);
    } else {
      form.resetFields();
    }
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingService(null);
    form.resetFields();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editingService) {
        // Update
        setServices(services.map(s => s.id === editingService.id ? { ...s, ...values } : s));
        message.success('Cập nhật dịch vụ thành công');
      } else {
        // Add
        const newService: Service = {
          ...values,
          id: Math.max(...services.map(s => s.id), 0) + 1,
        };
        setServices([...services, newService]);
        message.success('Thêm dịch vụ thành công');
      }
      handleCancel();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleDelete = (id: number) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc muốn xóa dịch vụ này?',
      onOk: () => {
        setServices(services.filter(s => s.id !== id));
        message.success('Xóa dịch vụ thành công');
      },
    });
  };

  const columns: ColumnsType<Service> = [
    {
      title: 'Tên dịch vụ',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Giá (VNĐ)',
      dataIndex: 'price',
      sorter: (a, b) => a.price - b.price,
      render: (price) => price.toLocaleString(),
    },
    {
      title: 'Thời gian (phút)',
      dataIndex: 'duration',
      sorter: (a, b) => a.duration - b.duration,
    },
    {
      title: 'Thao tác',
      render: (_, record) => (
        <Space>
          <Button type="link" onClick={() => showModal(record)}>
            Sửa
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Button type="primary" onClick={() => showModal()} style={{ marginBottom: 16 }}>
        Thêm dịch vụ
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={services}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingService ? 'Sửa dịch vụ' : 'Thêm dịch vụ'}
        open={isModalVisible}
        onOk={handleSubmit}
        onCancel={handleCancel}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Tên dịch vụ"
            rules={[{ required: true, message: 'Vui lòng nhập tên dịch vụ' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="price"
            label="Giá (VNĐ)"
            rules={[{ required: true, message: 'Vui lòng nhập giá' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Thời gian (phút)"
            rules={[{ required: true, message: 'Vui lòng nhập thời gian' }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ServiceManagement;