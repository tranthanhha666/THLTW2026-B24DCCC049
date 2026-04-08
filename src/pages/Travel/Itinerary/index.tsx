import React, { useEffect, useState } from 'react';
import {
  Form,
  Input,
  InputNumber,
  Button,
  Modal,
  message,
  DatePicker,
  Space,
  Popconfirm,
  Table,
  Card,
  Row,
  Col,
  Tag,
  Tooltip,
  Empty,
  Badge,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  SaveOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import { PageContainer } from '@ant-design/pro-layout';
import { useItineraryService } from '@/services/Travel/itinerary';
import { useDestinationService } from '@/services/Travel/destination';

interface DayData {
  dayNumber: number;
  date: string;
  destinations: Travel.IItineraryDestination[];
}

const ItineraryForm: React.FC<{
  visible: boolean;
  loading: boolean;
  initialData?: Travel.IItinerary;
  onSubmit: (data: Travel.IItinerary) => void;
  onCancel: () => void;
}> = ({ visible, loading, initialData, onSubmit, onCancel }) => {
  const [form] = Form.useForm();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const startDate = values.startDate as Dayjs;
      const endDate = values.endDate as Dayjs;
      const days = endDate.diff(startDate, 'day') + 1;

      const data: Travel.IItinerary = {
        id: initialData?.id || '',
        ...values,
        startDate: startDate.format('YYYY-MM-DD'),
        endDate: endDate.format('YYYY-MM-DD'),
        totalDays: days,
        days: initialData?.days || [],
      };
      onSubmit(data);
      form.resetFields();
    } catch {
      // Form validation failed
    }
  };

  return (
    <Modal
      title={initialData ? 'Chỉnh sửa lịch trình' : 'Tạo lịch trình mới'}
      visible={visible}
      onOk={handleSubmit}
      onCancel={onCancel}
      confirmLoading={loading}
      width={600}
    >
      <Form form={form} layout="vertical" initialValues={initialData}>
        <Form.Item
          name="title"
          label="Tên lịch trình"
          rules={[{ required: true, message: 'Vui lòng nhập tên' }]}
        >
          <Input placeholder="VD: Chuyến đi Phú Quốc" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Mô tả"
          rules={[{ required: false }]}
        >
          <Input.TextArea rows={3} placeholder="Mô tả về chuyến đi" />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="startDate"
              label="Ngày bắt đầu"
              rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="endDate"
              label="Ngày kết thúc"
              rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
            >
              <DatePicker style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="totalBudget"
          label="Ngân sách tổng (VND)"
          rules={[{ required: true, message: 'Vui lòng nhập ngân sách' }]}
        >
          <InputNumber min={0} placeholder="5000000" style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

const CreateItinerary: React.FC = () => {
  const [itinerary, setItinerary] = useState<Travel.IItinerary | null>(null);
  const [days, setDays] = useState<DayData[]>([]);
  const [destinations, setDestinations] = useState<Travel.IDestination[]>([]);
  const [loading, setLoading] = useState(false);
  const [formModalVisible, setFormModalVisible] = useState(false);
  const [addDestinationModal, setAddDestinationModal] = useState(false);
  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);

  const itineraryService = useItineraryService();
  const destinationService = useDestinationService();

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const result = await destinationService.getDestinations({ limit: 1000 });
      setDestinations(result.data?.data?.result || result.data?.data || []);
    } catch (error) {
      message.error('Tải danh sách điểm đến thất bại');
      console.error(error);
    }
  };

  const handleCreateItinerary = (data: Travel.IItinerary) => {
    setItinerary(data);
    setFormModalVisible(false);

    // Initialize days
    const initDays: DayData[] = [];
    const start = dayjs(data.startDate);
    for (let i = 0; i < data.totalDays; i++) {
      initDays.push({
        dayNumber: i + 1,
        date: start.add(i, 'day').format('YYYY-MM-DD'),
        destinations: [],
      });
    }
    setDays(initDays);
    message.success('Lịch trình đã tạo');
  };

  const handleAddDestination = (destination: Travel.IDestination) => {
    if (!itinerary) return;

    const dayData = days.find(d => d.dayNumber === selectedDayNumber);
    if (!dayData) return;

    const newDestination: Travel.IItineraryDestination = {
      id: `${destination.id}-${Date.now()}`,
      destinationId: destination.id,
      destinationName: destination.name,
      order: dayData.destinations.length + 1,
      viewingTime: destination.viewingTime,
      transportTime: 0,
      estimatedCost: destination.priceFood + destination.priceAccommodation + destination.priceTransport,
    };

    const updatedDays = days.map(day => {
      if (day.dayNumber === selectedDayNumber) {
        return {
          ...day,
          destinations: [...day.destinations, newDestination],
        };
      }
      return day;
    });

    setDays(updatedDays);
    setAddDestinationModal(false);
    message.success(`Đã thêm ${destination.name} vào ngày ${selectedDayNumber}`);
  };

  const handleRemoveDestination = (dayNumber: number, destinationId: string) => {
    const updatedDays = days.map(day => {
      if (day.dayNumber === dayNumber) {
        return {
          ...day,
          destinations: day.destinations.filter(d => d.id !== destinationId),
        };
      }
      return day;
    });
    setDays(updatedDays);
    message.success('Đã xóa điểm đến');
  };

  const handleReorderDestination = (dayNumber: number, fromIndex: number, toIndex: number) => {
    if (toIndex < 0 || toIndex >= days.find(d => d.dayNumber === dayNumber)?.destinations.length!) return;

    const updatedDays = days.map(day => {
      if (day.dayNumber === dayNumber) {
        const newDestinations = [...day.destinations];
        const [moved] = newDestinations.splice(fromIndex, 1);
        newDestinations.splice(toIndex, 0, moved);
        return {
          ...day,
          destinations: newDestinations.map((d, idx) => ({ ...d, order: idx + 1 })),
        };
      }
      return day;
    });
    setDays(updatedDays);
  };

  const handleSaveItinerary = async () => {
    if (!itinerary) return;

    setLoading(true);
    try {
      const updatedItinerary: Travel.IItinerary = {
        ...itinerary,
        days: days.map(day => ({
          dayNumber: day.dayNumber,
          date: day.date,
          destinations: day.destinations,
        })),
      };

      await itineraryService.createItinerary(updatedItinerary);
      message.success('Lưu lịch trình thành công');
      setItinerary(null);
      setDays([]);
    } catch (error) {
      message.error('Lưu lịch trình thất bại');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!itinerary) {
    return (
      <PageContainer>
        <Card>
          <Empty
            description="Bạn chưa tạo lịch trình"
            style={{ marginTop: '60px', marginBottom: '60px' }}
          >
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={() => setFormModalVisible(true)}
            >
              Tạo lịch trình mới
            </Button>
          </Empty>
        </Card>

        <ItineraryForm
          visible={formModalVisible}
          loading={loading}
          onSubmit={handleCreateItinerary}
          onCancel={() => setFormModalVisible(false)}
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Card style={{ marginBottom: '24px' }}>
        <Row justify="space-between" align="middle">
          <div>
            <h2>{itinerary.title}</h2>
            <Space>
              <span>
                {dayjs(itinerary.startDate).format('DD/MM/YYYY')} -{' '}
                {dayjs(itinerary.endDate).format('DD/MM/YYYY')}
              </span>
              <Badge
                count={`${itinerary.totalDays} ngày`}
                color="#1890ff"
              />
              <Tag>Ngân sách: {itinerary.totalBudget.toLocaleString()}đ</Tag>
            </Space>
          </div>
          <Space>
            <Button
              icon={<SaveOutlined />}
              type="primary"
              loading={loading}
              onClick={handleSaveItinerary}
            >
              Lưu lịch trình
            </Button>
          </Space>
        </Row>
      </Card>

      <Row gutter={[16, 16]}>
        {days.map(dayData => (
          <Col key={dayData.dayNumber} xs={24} md={12} lg={8}>
            <Card
              title={
                <div>
                  <span>Ngày {dayData.dayNumber}</span>
                  <span style={{ marginLeft: '8px', color: '#666', fontSize: '12px' }}>
                    ({dayjs(dayData.date).format('DD/MM/YYYY')})
                  </span>
                </div>
              }
              extra={
                <Button
                  type="primary"
                  size="small"
                  icon={<PlusOutlined />}
                  onClick={() => {
                    setSelectedDayNumber(dayData.dayNumber);
                    setAddDestinationModal(true);
                  }}
                >
                  Thêm
                </Button>
              }
            >
              {dayData.destinations.length === 0 ? (
                <Empty description="Chưa có điểm đến" />
              ) : (
                <Space direction="vertical" style={{ width: '100%' }} size="small">
                  {dayData.destinations.map((dest, idx) => (
                    <Card
                      key={dest.id}
                      size="small"
                      style={{ backgroundColor: '#fafafa' }}
                    >
                      <Row justify="space-between" align="middle" gutter={8}>
                        <Col flex="auto">
                          <div>
                            <strong>
                              {idx + 1}. {dest.destinationName}
                            </strong>
                            <div style={{ color: '#666', fontSize: '12px', marginTop: '4px' }}>
                              Tham quan: {dest.viewingTime} phút
                            </div>
                            <div style={{ color: '#666', fontSize: '12px' }}>
                              Chi phí: {dest.estimatedCost.toLocaleString()}đ
                            </div>
                          </div>
                        </Col>
                        <Col>
                          <Space direction="vertical" size={0}>
                            <Tooltip title="Lên">
                              <Button
                                type="text"
                                size="small"
                                icon={<ArrowUpOutlined />}
                                disabled={idx === 0}
                                onClick={() =>
                                  handleReorderDestination(dayData.dayNumber, idx, idx - 1)
                                }
                              />
                            </Tooltip>
                            <Tooltip title="Xuống">
                              <Button
                                type="text"
                                size="small"
                                icon={<ArrowDownOutlined />}
                                disabled={idx === dayData.destinations.length - 1}
                                onClick={() =>
                                  handleReorderDestination(dayData.dayNumber, idx, idx + 1)
                                }
                              />
                            </Tooltip>
                            <Popconfirm
                              title="Xóa điểm đến - Chắc chắn xóa?"
                              onConfirm={() =>
                                handleRemoveDestination(dayData.dayNumber, dest.id)
                              }
                              okText="Xóa"
                              cancelText="Hủy"
                            >
                              <Button
                                type="text"
                                size="small"
                                danger
                                icon={<DeleteOutlined />}
                              />
                            </Popconfirm>
                          </Space>
                        </Col>
                      </Row>
                    </Card>
                  ))}
                </Space>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      {/* Add destination modal */}
      <Modal
        title={`Thêm điểm đến - Ngày ${selectedDayNumber}`}
        visible={addDestinationModal}
        onCancel={() => setAddDestinationModal(false)}
        footer={null}
        width={600}
      >
        <Table
          columns={[
            {
              title: 'Tên điểm đến',
              dataIndex: 'name',
              key: 'name',
            },
            {
              title: 'Thời gian',
              dataIndex: 'viewingTime',
              key: 'viewingTime',
              render: (text: number) => `${text} phút`,
            },
            {
              title: 'Đánh giá',
              dataIndex: 'rating',
              key: 'rating',
              render: (text: number) => `${text.toFixed(1)}★`,
            },
            {
              title: 'Thao tác',
              key: 'action',
              render: (_, record: Travel.IDestination) => (
                <Button
                  type="primary"
                  size="small"
                  onClick={() => handleAddDestination(record)}
                >
                  Thêm
                </Button>
              ),
            },
          ]}
          dataSource={destinations}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Modal>

      <ItineraryForm
        visible={formModalVisible}
        loading={loading}
        initialData={itinerary}
        onSubmit={handleCreateItinerary}
        onCancel={() => setFormModalVisible(false)}
      />
    </PageContainer>
  );
};

export default CreateItinerary;
