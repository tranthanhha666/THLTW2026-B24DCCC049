import React, { useState, useEffect } from 'react';
import { Button, Table, Modal, Form, InputNumber, Select, Space, message, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

interface SoVanBang {
  id: string;
  nam: number;
  soDauTienVaoSo: number;
  soHieuVanBangTiepTheo: string;
  trangThai: 'active' | 'inactive';
  ngayTao: string;
}

interface Props {
  onRefresh: () => void;
}

const SoVanBangManagement: React.FC<Props> = ({ onRefresh }) => {
  const [data, setData] = useState<SoVanBang[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    try {
      const stored = localStorage.getItem('soVanBang');
      if (stored) {
        setData(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    }
  };

  const saveData = (newData: SoVanBang[]) => {
    localStorage.setItem('soVanBang', JSON.stringify(newData));
    setData(newData);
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
        const newItem: SoVanBang = {
          id: Date.now().toString(),
          ...values,
          soHieuVanBangTiepTheo: `${values.nam}/001`,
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

  const handleEdit = (record: SoVanBang) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const columns = [
    {
      title: 'Năm',
      dataIndex: 'nam',
      key: 'nam',
      width: 80,
    },
    {
      title: 'Số đầu tiên vào sổ',
      dataIndex: 'soDauTienVaoSo',
      key: 'soDauTienVaoSo',
    },
    {
      title: 'Số hiệu VB tiếp theo',
      dataIndex: 'soHieuVanBangTiepTheo',
      key: 'soHieuVanBangTiepTheo',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      render: (status: string) => (
        <span style={{ color: status === 'active' ? 'green' : 'red' }}>
          {status === 'active' ? '✓ Đang sử dụng' : '✗ Không sử dụng'}
        </span>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: SoVanBang) => (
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
          Tạo sổ văn bằng
        </Button>
      </div>

      <Table columns={columns} dataSource={data} rowKey="id" size="small" />

      <Modal
        title={editingId ? 'Cập nhật sổ văn bằng' : 'Tạo sổ văn bằng'}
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
            name="nam"
            label="Năm"
            rules={[{ required: true, message: 'Vui lòng nhập năm' }]}
          >
            <InputNumber min={2000} max={2100} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="soDauTienVaoSo"
            label="Số đầu tiên vào sổ"
            rules={[{ required: true, message: 'Vui lòng nhập số' }]}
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
        </Form>
      </Modal>
    </Card>
  );
};

export default SoVanBangManagement;
