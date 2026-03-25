import React, { useState, useEffect } from 'react';
import { Button, Table, Modal, Form, Input, InputNumber, Select, Space, message, Popconfirm, Card, DatePicker } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

interface QuyetDinh {
  id: string;
  soQD: string;
  ngayBanHanh: string;
  trichYeu: string;
  soVanBangId: string;
  tongSoSinhVien: number;
  trangThai: 'draft' | 'published' | 'closed';
  ngayTao: string;
}

interface SoVanBang {
  id: string;
  nam: number;
}

interface Props {
  onRefresh: () => void;
}

const QuyetDinhManagement: React.FC<Props> = ({ onRefresh }) => {
  const [data, setData] = useState<QuyetDinh[]>([]);
  const [soVanBangList, setSoVanBangList] = useState<SoVanBang[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadData();
    loadSoVanBang();
  }, []);

  const loadData = () => {
    try {
      const stored = localStorage.getItem('quyetDinh');
      if (stored) {
        setData(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    }
  };

  const loadSoVanBang = () => {
    try {
      const stored = localStorage.getItem('soVanBang');
      if (stored) {
        setSoVanBangList(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Lỗi tải sổ văn bằng:', error);
    }
  };

  const saveData = (newData: QuyetDinh[]) => {
    localStorage.setItem('quyetDinh', JSON.stringify(newData));
    setData(newData);
  };

  const handleAdd = async (values: any) => {
    try {
      if (editingId) {
        const updated = data.map(item =>
          item.id === editingId
            ? { ...item, ...values, ngayBanHanh: values.ngayBanHanh.toISOString() }
            : item
        );
        saveData(updated);
        message.success('Cập nhật thành công');
      } else {
        const newItem: QuyetDinh = {
          id: Date.now().toString(),
          ...values,
          ngayBanHanh: values.ngayBanHanh.toISOString(),
          ngayTao: new Date().toISOString(),
        };
        saveData([...data, newItem]);
        message.success('Tạo thành công');
      }
      setModalVisible(false);
      form.resetFields();
      setEditingId(null);
    } catch (error: any) {
      message.error(error?.message || 'Lỗi khi lưu dữ liệu');
    }
  };

  const handleDelete = (id: string) => {
    saveData(data.filter(item => item.id !== id));
    message.success('Xóa thành công');
  };

  const handleEdit = (record: QuyetDinh) => {
    setEditingId(record.id);
    form.setFieldsValue({
      ...record,
      ngayBanHanh: dayjs(record.ngayBanHanh),
    });
    setModalVisible(true);
  };

  const columns = [
    {
      title: 'Số QĐ',
      dataIndex: 'soQD',
      key: 'soQD',
      width: 120,
    },
    {
      title: 'Ngày ban hành',
      dataIndex: 'ngayBanHanh',
      key: 'ngayBanHanh',
      render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Trích yếu',
      dataIndex: 'trichYeu',
      key: 'trichYeu',
      ellipsis: true,
    },
    {
      title: 'Tổng SV',
      dataIndex: 'tongSoSinhVien',
      key: 'tongSoSinhVien',
      width: 80,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      render: (status: string) => {
        const colors = { draft: 'gold', published: 'green', closed: 'red' };
        const labels = { draft: 'Nháp', published: 'Công bố', closed: 'Đóng' };
        return <span style={{ color: colors[status as keyof typeof colors] }}>{labels[status as keyof typeof labels]}</span>;
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: QuyetDinh) => (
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
          Tạo quyết định
        </Button>
      </div>

      <Table columns={columns} dataSource={data} rowKey="id" size="small" />

      <Modal
        title={editingId ? 'Cập nhật quyết định' : 'Tạo quyết định'}
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setEditingId(null);
        }}
        onOk={() => form.submit()}
        width={700}
      >
        <Form form={form} layout="vertical" onFinish={handleAdd}>
          <Form.Item
            name="soQD"
            label="Số Quyết Định"
            rules={[{ required: true, message: 'Vui lòng nhập số QĐ' }]}
          >
            <Input placeholder="Ví dụ: QĐ.2024.001" />
          </Form.Item>

          <Form.Item
            name="soVanBangId"
            label="Sổ Văn Bằng"
            rules={[{ required: true, message: 'Vui lòng chọn sổ' }]}
          >
            <Select placeholder="Chọn sổ văn bằng">
              {soVanBangList.map(item => (
                <Select.Option key={item.id} value={item.id}>
                  Năm {item.nam}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="ngayBanHanh"
            label="Ngày Ban Hành"
            rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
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
            rules={[{ required: true, message: 'Vui lòng nhập tổng số' }]}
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
        </Form>
      </Modal>
    </Card>
  );
};

export default QuyetDinhManagement;
