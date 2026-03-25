import React, { useState, useEffect } from 'react';
import {
  Card,
  Form,
  Button,
  Row,
  Col,
  Table,
  Input,
  InputNumber,
  DatePicker,
  Drawer,
  Statistic,
  message,
  Space,
  Empty,
} from 'antd';
import { SearchOutlined } from '@ant-design/icons';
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

interface SearchLog {
  id: string;
  quyetDinhId: string;
  ngayTraCuu: string;
  soLan: number;
}

const VanBangSearch: React.FC = () => {
  const [form] = Form.useForm();
  const [data, setData] = useState<ThongTinVanBang[]>([]);
  const [searchResults, setSearchResults] = useState<ThongTinVanBang[]>([]);
  const [selectedRecord, setSelectedRecord] = useState<ThongTinVanBang | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchCount, setSearchCount] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    try {
      const stored = localStorage.getItem('thongTinVanBang');
      setData(stored ? JSON.parse(stored) : []);
    } catch (error) {
      console.error('Lỗi tải dữ liệu:', error);
    }
  };

  const recordSearch = (quyetDinhId: string) => {
    try {
      const logKey = 'traCuuLog';
      const logs = localStorage.getItem(logKey);
      const existing = logs ? JSON.parse(logs) : [];
      
      const existingLog = existing.find((log: SearchLog) => log.quyetDinhId === quyetDinhId);
      if (existingLog) {
        existingLog.soLan += 1;
        existingLog.ngayTraCuu = new Date().toISOString();
      } else {
        existing.push({
          id: Date.now().toString(),
          quyetDinhId,
          ngayTraCuu: new Date().toISOString(),
          soLan: 1,
        });
      }
      localStorage.setItem(logKey, JSON.stringify(existing));
    } catch (error) {
      console.error('Lỗi ghi log:', error);
    }
  };

  const handleSearch = async (values: any) => {
    try {
      setLoading(true);
      const paramCount = Object.values(values).filter(v => v !== undefined && v !== null && v !== '').length;

      if (paramCount < 2) {
        message.error('Vui lòng nhập ít nhất 2 tham số tìm kiếm');
        setLoading(false);
        return;
      }

      let results = data;

      if (values.soHieuVanBang) {
        results = results.filter(item =>
          item.soHieuVanBang.toLowerCase().includes(values.soHieuVanBang.toLowerCase())
        );
      }

      if (values.soVaoSo) {
        results = results.filter(item => item.soVaoSo === values.soVaoSo);
      }

      if (values.maSinhVien) {
        results = results.filter(item =>
          item.maSinhVien.toLowerCase().includes(values.maSinhVien.toLowerCase())
        );
      }

      if (values.hoTen) {
        results = results.filter(item =>
          item.hoTen.toLowerCase().includes(values.hoTen.toLowerCase())
        );
      }

      if (values.ngaySinh) {
        const searchDate = values.ngaySinh.format('YYYY-MM-DD');
        results = results.filter(item =>
          dayjs(item.ngaySinh).format('YYYY-MM-DD') === searchDate
        );
      }

      setSearchResults(results);
      setSearchCount(results.length);

      if (results.length > 0) {
        results.forEach(result => recordSearch(result.quyetDinhId));
        message.success(`Tìm được ${results.length} kết quả`);
      } else {
        message.info('Không tìm thấy kết quả phù hợp');
      }
    } catch (error) {
      message.error('Lỗi khi tìm kiếm');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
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
      title: 'Mã SV',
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
      title: 'Chi tiết',
      key: 'action',
      width: 80,
      render: (_: any, record: ThongTinVanBang) => (
        <Button
          type="link"
          onClick={() => {
            setSelectedRecord(record);
            setDrawerVisible(true);
          }}
        >
          Xem
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <Card
        title="Tra cứu Văn bằng"
        style={{ marginBottom: 24 }}
        extra={<span style={{ fontSize: '12px', color: '#999' }}>*Nhập ít nhất 2 tham số</span>}
      >
        <Form form={form} layout="vertical" onFinish={handleSearch}>
          <Row gutter={16}>
            <Col xs={24} sm={12} lg={6}>
              <Form.Item name="soHieuVanBang" label="Số hiệu Văn bằng">
                <Input placeholder="VD: 2023/001" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Form.Item name="soVaoSo" label="Số vào sổ">
                <InputNumber style={{ width: '100%' }} placeholder="VD: 1" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Form.Item name="maSinhVien" label="Mã Sinh viên">
                <Input placeholder="VD: SV001" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Form.Item name="hoTen" label="Họ tên">
                <Input placeholder="VD: Nguyễn Văn A" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12} lg={6}>
              <Form.Item name="ngaySinh" label="Ngày sinh">
                <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12} lg={6} style={{ display: 'flex', alignItems: 'flex-end' }}>
              <Button type="primary" icon={<SearchOutlined />} htmlType="submit" loading={loading} block>
                Tìm kiếm
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>

      {searchCount > 0 && (
        <Card style={{ marginBottom: 24 }}>
          <Statistic title="Kết quả tìm được" value={searchCount} />
        </Card>
      )}

      {searchResults.length > 0 ? (
        <Card>
          <Table columns={columns} dataSource={searchResults} rowKey="id" size="small" pagination={{ pageSize: 10 }} />
        </Card>
      ) : (
        searchResults.length === 0 && searchCount > 0 && (
          <Card>
            <Empty description="Không tìm thấy kết quả" />
          </Card>
        )
      )}

      <Drawer
        title="Chi tiết Văn bằng"
        onClose={() => setDrawerVisible(false)}
        visible={drawerVisible}
        width={600}
      >
        {selectedRecord && (
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            <div>
              <h4>Thông tin cơ bản</h4>
              <p>
                <strong>Số hiệu VB:</strong> {selectedRecord.soHieuVanBang}
              </p>
              <p>
                <strong>Số vào sổ:</strong> {selectedRecord.soVaoSo}
              </p>
              <p>
                <strong>Mã Sinh viên:</strong> {selectedRecord.maSinhVien}
              </p>
              <p>
                <strong>Họ tên:</strong> {selectedRecord.hoTen}
              </p>
              <p>
                <strong>Ngày sinh:</strong> {dayjs(selectedRecord.ngaySinh).format('DD/MM/YYYY')}
              </p>
            </div>
            {Object.keys(selectedRecord.duLieuThem || {}).length > 0 && (
              <div>
                <h4>Thông tin bổ sung</h4>
                {Object.entries(selectedRecord.duLieuThem).map(([key, value]: [string, any]) => (
                  <p key={key}>
                    <strong>{key}:</strong> {String(value)}
                  </p>
                ))}
              </div>
            )}
          </Space>
        )}
      </Drawer>
    </div>
  );
};

export default VanBangSearch;

