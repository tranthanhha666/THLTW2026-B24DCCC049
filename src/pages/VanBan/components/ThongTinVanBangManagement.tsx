import React, { useState, useEffect } from 'react';
import {
  Button,
  Table,
  Modal,
  Space,
  message,
  Popconfirm,
  Form,
  Select,
  Row,
  Col,
  Card,
  Input,
  InputNumber,
  DatePicker,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

interface ThongTinVanBang {
  id: string;
  soVaoSo: number;
  soHieuVanBang: string;
  maSinhVien: string;
  hoTen: string;
  ngaySinh: string;
  quyetDinhId: string;
  soVanBangId: string;
  duLieuThem: Record<string, any>;
  trangThai: string;
  ngayTao: string;
}

interface TruongThongTin {
  id: string;
  ten: string;
  kieuDuLieu: 'string' | 'number' | 'date';
  batBuoc: boolean;
  thuTu: number;
}

interface QuyetDinh {
  id: string;
  soQD: string;
  trichYeu: string;
}

interface SoVanBang {
  id: string;
  nam: number;
}

interface Props {
  onRefresh: () => void;
}

const ThongTinVanBangManagement: React.FC<Props> = ({ onRefresh }) => {
  const [data, setData] = useState<ThongTinVanBang[]>([]);
  const [quyetDinhList, setQuyetDinhList] = useState<QuyetDinh[]>([]);
  const [truongList, setTruongList] = useState<TruongThongTin[]>([]);
  const [soVanBangList, setSoVanBangList] = useState<SoVanBang[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedQuyetDinh, setSelectedQuyetDinh] = useState<string>('');
  const [form] = Form.useForm();

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = () => {
    try {
      const vb = localStorage.getItem('thongTinVanBang');
      setData(vb ? JSON.parse(vb) : []);

      const qd = localStorage.getItem('quyetDinh');
      setQuyetDinhList(qd ? JSON.parse(qd) : []);

      const tt = localStorage.getItem('truongThongTin');
      setTruongList(tt ? JSON.parse(tt).sort((a: any, b: any) => a.thuTu - b.thuTu) : []);

      const sv = localStorage.getItem('soVanBang');
      setSoVanBangList(sv ? JSON.parse(sv) : []);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    }
  };

  const saveData = (newData: ThongTinVanBang[]) => {
    localStorage.setItem('thongTinVanBang', JSON.stringify(newData));
    setData(newData);
  };

  const getNextSoVaoSo = (soVanBangId: string): number => {
    const filtered = data.filter(item => item.soVanBangId === soVanBangId);
    return filtered.length > 0 ? Math.max(...filtered.map(item => item.soVaoSo)) + 1 : 1;
  };

  const generateCertificateNumber = (soVanBangId: string, soVaoSo: number): string => {
    const soVB = soVanBangList.find(item => item.id === soVanBangId);
    if (!soVB) return `VB-${soVaoSo}`;
    return `${soVB.nam}/${String(soVaoSo).padStart(3, '0')}`;
  };

  const handleAdd = async (values: any) => {
    try {
      const soVanBangId = values.soVanBangId || selectedQuyetDinh;
      const qd = quyetDinhList.find(item => item.id === values.quyetDinhId);
      if (!qd) {
        message.error('Vui lòng chọn quyết định');
        return;
      }

      if (editingId) {
        const updated = data.map(item =>
          item.id === editingId
            ? {
                ...item,
                ...values,
                soVanBangId,
                ngaySinh: values.ngaySinh?.toISOString(),
                duLieuThem: values.duLieuThem || {},
              }
            : item
        );
        saveData(updated);
        message.success('Cập nhật thành công');
      } else {
        const soVaoSo = getNextSoVaoSo(soVanBangId);
        const newItem: ThongTinVanBang = {
          id: Date.now().toString(),
          soVaoSo,
          soHieuVanBang: generateCertificateNumber(soVanBangId, soVaoSo),
          maSinhVien: values.maSinhVien,
          hoTen: values.hoTen,
          ngaySinh: values.ngaySinh?.toISOString() || '',
          quyetDinhId: values.quyetDinhId,
          soVanBangId,
          duLieuThem: values.duLieuThem || {},
          trangThai: 'completed',
          ngayTao: new Date().toISOString(),
        };
        saveData([...data, newItem]);
        message.success('Thêm thành công');
      }
      setModalVisible(false);
      form.resetFields();
      setEditingId(null);
    } catch (error: any) {
      message.error(error?.message || 'Lỗi khi lưu');
    }
  };

  const handleDelete = (id: string) => {
    saveData(data.filter(item => item.id !== id));
    message.success('Xóa thành công');
  };

  const handleEdit = (record: ThongTinVanBang) => {
    setEditingId(record.id);
    const formValues: any = {
      ...record,
      ngaySinh: dayjs(record.ngaySinh),
      soVanBangId: record.soVanBangId,
      duLieuThem: record.duLieuThem || {},
    };
    form.setFieldsValue(formValues);
    setModalVisible(true);
  };

  const filteredData = selectedQuyetDinh ? data.filter(item => item.quyetDinhId === selectedQuyetDinh) : data;

  const columns: any = [
    {
      title: 'Số vào sổ',
      dataIndex: 'soVaoSo',
      key: 'soVaoSo',
      width: 80,
    },
    {
      title: 'Số hiệu VB',
      dataIndex: 'soHieuVanBang',
      key: 'soHieuVanBang',
      width: 120,
    },
    {
      title: 'MSV',
      dataIndex: 'maSinhVien',
      key: 'maSinhVien',
      width: 100,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      key: 'hoTen',
    },
    {
      title: 'Ngày sinh',
      dataIndex: 'ngaySinh',
      key: 'ngaySinh',
      width: 100,
      render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 100,
      fixed: 'right',
      render: (_: any, record: ThongTinVanBang) => (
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
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={12}>
          <Select
            placeholder="Lọc theo quyết định..."
            style={{ width: '100%' }}
            value={selectedQuyetDinh}
            onChange={setSelectedQuyetDinh}
            allowClear
            options={quyetDinhList.map(item => ({
              value: item.id,
              label: `${item.soQD}`,
            }))}
          />
        </Col>
        <Col span={12} style={{ textAlign: 'right' }}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingId(null);
              form.resetFields();
              setModalVisible(true);
            }}
          >
            Thêm Văn Bằng
          </Button>
        </Col>
      </Row>

      <Table columns={columns} dataSource={filteredData} rowKey="id" size="small" scroll={{ x: true }} />

      <Modal
        title={editingId ? 'Cập nhật Văn Bằng' : 'Thêm Văn Bằng'}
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
          <h4>Thông tin cơ bản</h4>

          <Form.Item
            name="quyetDinhId"
            label="Quyết Định"
            rules={[{ required: true, message: 'Vui lòng chọn' }]}
          >
            <Select placeholder="Chọn quyết định">
              {quyetDinhList.map(item => (
                <Select.Option key={item.id} value={item.id}>
                  {item.soQD}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="maSinhVien"
                label="Mã Sinh Viên"
                rules={[{ required: true, message: 'Bắt buộc' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="hoTen"
                label="Họ Tên"
                rules={[{ required: true, message: 'Bắt buộc' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="ngaySinh"
            label="Ngày Sinh"
            rules={[{ required: true, message: 'Bắt buộc' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          {truongList.length > 0 && (
            <>
              <h4 style={{ marginTop: 20 }}>Thông tin bổ sung</h4>
              {truongList.map(truong => {
                const fieldPath = ['duLieuThem', truong.id];
                return (
                  <Form.Item
                    key={truong.id}
                    name={fieldPath}
                    label={truong.ten}
                    rules={truong.batBuoc ? [{ required: true, message: `${truong.ten} bắt buộc` }] : []}
                  >
                    {truong.kieuDuLieu === 'string' && <Input />}
                    {truong.kieuDuLieu === 'number' && <InputNumber style={{ width: '100%' }} />}
                    {truong.kieuDuLieu === 'date' && <DatePicker style={{ width: '100%' }} />}
                  </Form.Item>
                );
              })}
            </>
          )}
        </Form>
      </Modal>
    </Card>
  );
};

export default ThongTinVanBangManagement;
