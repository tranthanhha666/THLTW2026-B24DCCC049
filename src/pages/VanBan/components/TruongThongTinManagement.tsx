import React, { useState, useEffect } from 'react';
import { Button, Table, Modal, Form, Input, Select, Space, message, Popconfirm, Card, InputNumber, Checkbox } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface TruongThongTin {
  id: string;
  ten: string;
  kieuDuLieu: 'string' | 'number' | 'date';
  batBuoc: boolean;
  thuTu: number;
  ngayTao: string;
}

interface Props {
  onRefresh: () => void;
}

const TruongThongTinManagement: React.FC<Props> = ({ onRefresh }) => {
  const [data, setData] = useState<TruongThongTin[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    try {
      const stored = localStorage.getItem('truongThongTin');
      if (stored) {
        setData(JSON.parse(stored).sort((a: any, b: any) => a.thuTu - b.thuTu));
      }
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    }
  };

  const saveData = (newData: TruongThongTin[]) => {
    localStorage.setItem('truongThongTin', JSON.stringify(newData));
    setData(newData.sort((a, b) => a.thuTu - b.thuTu));
  };

  const handleAdd = async (values: any) => {
    try {
      if (editingId) {
        const updated = data.map(item =>
          item.id === editingId ? { ...item, ...values } : item
        );
        saveData(updated);
        message.success('Cập nhật thành công');
      } else {
        const newItem: TruongThongTin = {
          id: Date.now().toString(),
          ...values,
          ngayTao: new Date().toISOString(),
        };
        saveData([...data, newItem]);
        message.success('Tạo thành công');
      }
      setModalVisible(false);
      form.resetFields();
      setEditingId(null);
    } catch (error) {
      message.error('Lỗi khi lưu dữ liệu');
    }
  };

  const handleDelete = (id: string) => {
    saveData(data.filter(item => item.id !== id));
    message.success('Xóa thành công');
  };

  const handleEdit = (record: TruongThongTin) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const columns = [
    {
      title: 'Tên Trường',
      dataIndex: 'ten',
      key: 'ten',
    },
    {
      title: 'Kiểu Dữ Liệu',
      dataIndex: 'kieuDuLieu',
      key: 'kieuDuLieu',
      render: (type: string) => {
        const typeMap = { string: 'Văn bản', number: 'Số', date: 'Ngày' };
        return typeMap[type as keyof typeof typeMap] || type;
      },
    },
    {
      title: 'Bắt Buộc',
      dataIndex: 'batBuoc',
      key: 'batBuoc',
      render: (req: boolean) => (req ? '✓ Có' : '✗ Không'),
    },
    {
      title: 'Thứ Tự',
      dataIndex: 'thuTu',
      key: 'thuTu',
      width: 80,
    },
    {
      title: 'Thao Tác',
      key: 'action',
      render: (_: any, record: TruongThongTin) => (
        <Space>
          <Button size="small" type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Popconfirm title="Xóa?" onConfirm={() => handleDelete(record.id)}>
            <Button size="small" type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card>
      <div style={{ marginBottom: 16 }}>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingId(null);
            form.resetFields();
            setModalVisible(true);
          }}
        >
          Thêm Trường Thông Tin
        </Button>
      </div>

      <Table columns={columns} dataSource={data} rowKey="id" size="small" />

      <Modal
        title={editingId ? 'Cập nhật trường thông tin' : 'Thêm trường thông tin'}
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setEditingId(null);
        }}
        onOk={() => form.submit()}
      >
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Form.Item
            name="ten"
            label="Tên Trường"
            rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
          >
            <Input placeholder="Ví dụ: Điểm trung bình, Xếp hạng..." />
          </Form.Item>

          <Form.Item
            name="kieuDuLieu"
            label="Kiểu Dữ Liệu"
            rules={[{ required: true, message: 'Vui lòng chọn kiểu' }]}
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
        </Form>
      </Modal>
    </Card>
  );
};

export default TruongThongTinManagement;

