import React, { useEffect, useState } from 'react';
import {
  Button,
  Table,
  Space,
  Popconfirm,
  message,
  Card,
  Row,
  Col,
  Input,
  Select,
  Tag,
  Image,
  Rate,
  Tooltip,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import DestinationForm from './Form';
import { useDestinationService } from '@/services/Travel/destination';

interface Column {
  title: string;
  dataIndex?: string;
  key: string;
  width?: string | number;
  render?: (text: any, record: Travel.IDestination, index: number) => React.ReactNode;
  sorter?: (a: any, b: any) => number;
  responsive?: ('xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl')[];
}

const DestinationManagement: React.FC = () => {
  const [data, setData] = useState<Travel.IDestination[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<Travel.IDestination | undefined>();
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState<string | undefined>();
  const [pagination, setPagination] = useState({ current: 1, pageSize: 20, total: 0 });

  const service = useDestinationService();

  const TYPE_OPTIONS = [
    { label: 'Biển', value: 'beach' },
    { label: 'Núi', value: 'mountain' },
    { label: 'Thành phố', value: 'city' },
    { label: 'Di tích lịch sử', value: 'historical' },
    { label: 'Khác', value: 'other' },
  ];

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, { label: string; color: string }> = {
      beach: { label: 'Biển', color: 'cyan' },
      mountain: { label: 'Núi', color: 'green' },
      city: { label: 'Thành phố', color: 'blue' },
      historical: { label: 'Di tích', color: 'orange' },
      other: { label: 'Khác', color: 'default' },
    };
    return typeMap[type];
  };

  const fetchDestinations = async (page = 1, pageSize = 20) => {
    setLoading(true);
    try {
      const result = await service.getDestinations({
        page,
        limit: pageSize,
        search: searchText,
        type: typeFilter,
      });
      setData(result.data?.data?.result || result.data?.data || []);
      setPagination({
        current: page,
        pageSize,
        total: result.data?.data?.total || 0,
      });
    } catch (error) {
      message.error('Tải danh sách thất bại');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations(1, pagination.pageSize);
  }, [searchText, typeFilter]);

  const handleCreate = () => {
    setSelectedRecord(undefined);
    setModalVisible(true);
  };

  const handleEdit = (record: Travel.IDestination) => {
    setSelectedRecord(record);
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await service.deleteDestination(id);
      message.success('Xóa thành công');
      fetchDestinations(pagination.current, pagination.pageSize);
    } catch (error) {
      message.error('Xóa thất bại');
      console.error(error);
    }
  };

  const handleSubmit = async (formData: Travel.IDestination) => {
    setLoading(true);
    try {
      if (formData.id) {
        await service.updateDestination(formData.id, formData);
        message.success('Cập nhật thành công');
      } else {
        await service.createDestination(formData);
        message.success('Tạo mới thành công');
      }
      setModalVisible(false);
      fetchDestinations(pagination.current, pagination.pageSize);
    } catch (error) {
      message.error('Lưu thất bại');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const columns: Column[] = [
    {
      title: 'Ảnh',
      dataIndex: 'image',
      key: 'image',
      width: 80,
      render: (image: string) => (
        <Image
          src={image}
          width={60}
          height={60}
          style={{ borderRadius: '4px', objectFit: 'cover' }}
          preview
        />
      ),
      responsive: ['md'],
    },
    {
      title: 'Tên điểm đến',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: Travel.IDestination) => (
        <Tooltip title={record.address}>
          <span>{text}</span>
        </Tooltip>
      ),
    },
    {
      title: 'Loại hình',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type: string) => {
        const typeInfo = getTypeLabel(type);
        return <Tag color={typeInfo.color}>{typeInfo.label}</Tag>;
      },
      responsive: ['lg'],
    },
    {
      title: 'Đánh giá',
      dataIndex: 'rating',
      key: 'rating',
      width: 120,
      render: (rating: number) => (
        <Space>
          <Rate disabled defaultValue={rating} />
          <span>({rating.toFixed(1)}★)</span>
        </Space>
      ),
      responsive: ['md'],
    },
    {
      title: 'Chi phí',
      key: 'price',
      width: 120,
      render: (_, record) => (
        <Space direction="vertical" size={0}>
          <span>Ăn: {record.priceFood.toLocaleString()}đ</span>
          <span>Lưu: {record.priceAccommodation.toLocaleString()}đ</span>
        </Space>
      ),
      responsive: ['lg'],
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 120,
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title="Xóa điểm đến - Bạn chắc chắn muốn xóa?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger size="small" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer>
      <Card>
        <Row gutter={16} style={{ marginBottom: 16 }}>
          <Col xs={24} sm={12} md={8}>
            <Input.Search
              placeholder="Tìm kiếm tên"
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Select
              placeholder="Lọc theo loại hình"
              value={typeFilter}
              onChange={setTypeFilter}
              options={[
                { label: 'Tất cả', value: undefined },
                ...TYPE_OPTIONS,
              ]}
              style={{ width: '100%' }}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={8} style={{ textAlign: 'right' }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreate}
            >
              Thêm mới
            </Button>
          </Col>
        </Row>

        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
          pagination={{
            ...pagination,
            onChange: (page, pageSize) => fetchDestinations(page, pageSize),
            showSizeChanger: true,
            showTotal: total => `Tổng cộng ${total} điểm đến`,
          }}
          scroll={{ x: 900 }}
        />
      </Card>

      <DestinationForm
        visible={modalVisible}
        loading={loading}
        initialData={selectedRecord}
        onSubmit={handleSubmit}
        onCancel={() => setModalVisible(false)}
      />
    </PageContainer>
  );
};

export default DestinationManagement;
