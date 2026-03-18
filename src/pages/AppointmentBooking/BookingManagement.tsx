import { Table, Button, Space, Select, Tag, message, Modal, Form, Input, Rate } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useState } from 'react';
import { Booking, BookingStatus, Review } from '@/types';

const { Option } = Select;

const BookingManagement: React.FC = () => {
  const { bookings, setBookings, services, staff, reviews, setReviews } = useModel('store');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | undefined>();
  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [reviewForm] = Form.useForm();

  const handleStatusChange = (bookingId: string, newStatus: BookingStatus) => {
    setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    message.success('Cập nhật trạng thái thành công');
  };

  const handleDelete = (id: string) => {
    Modal.confirm({
      title: 'Xác nhận xóa',
      content: 'Bạn có chắc muốn xóa lịch hẹn này?',
      onOk: () => {
        setBookings(bookings.filter(b => b.id !== id));
        message.success('Xóa lịch hẹn thành công');
      },
    });
  };

  const handleReview = (booking: Booking) => {
    setSelectedBooking(booking);
    reviewForm.resetFields();
    setReviewModalVisible(true);
  };

  const getStatusColor = (status: BookingStatus) => {
    switch (status) {
      case 'Chờ duyệt': return 'orange';
      case 'Xác nhận': return 'blue';
      case 'Hoàn thành': return 'green';
      case 'Hủy': return 'red';
      default: return 'default';
    }
  };

  const filteredBookings = statusFilter ? bookings.filter(b => b.status === statusFilter) : bookings;

  const columns: ColumnsType<Booking> = [
    {
      title: 'Khách hàng',
      dataIndex: 'customerName',
      sorter: (a, b) => a.customerName.localeCompare(b.customerName),
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phone',
    },
    {
      title: 'Dịch vụ',
      render: (_, record) => services.find(s => s.id === record.serviceId)?.name,
    },
    {
      title: 'Nhân viên',
      render: (_, record) => staff.find(s => s.id === record.staffId)?.name,
    },
    {
      title: 'Ngày',
      dataIndex: 'date',
      sorter: (a, b) => a.date.localeCompare(b.date),
    },
    {
      title: 'Giờ',
      dataIndex: 'time',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      render: (status: BookingStatus) => <Tag color={getStatusColor(status)}>{status}</Tag>,
      filters: [
        { text: 'Chờ duyệt', value: 'Chờ duyệt' },
        { text: 'Xác nhận', value: 'Xác nhận' },
        { text: 'Hoàn thành', value: 'Hoàn thành' },
        { text: 'Hủy', value: 'Hủy' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Thao tác',
      render: (_, record) => (
        <Space>
          <Select
            value={record.status}
            onChange={(value: BookingStatus) => handleStatusChange(record.id, value)}
            style={{ width: 120 }}
          >
            <Option value="Chờ duyệt">Chờ duyệt</Option>
            <Option value="Xác nhận">Xác nhận</Option>
            <Option value="Hoàn thành">Hoàn thành</Option>
            <Option value="Hủy">Hủy</Option>
          </Select>
          {record.status === 'Hoàn thành' && !reviews.some(r => r.bookingId === record.id) && (
            <Button type="link" onClick={() => handleReview(record)}>
              Đánh giá
            </Button>
          )}
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Select
          allowClear
          placeholder="Lọc theo trạng thái"
          style={{ width: 180 }}
          onChange={(value) => setStatusFilter(value)}
        >
          <Option value="Chờ duyệt">Chờ duyệt</Option>
          <Option value="Xác nhận">Xác nhận</Option>
          <Option value="Hoàn thành">Hoàn thành</Option>
          <Option value="Hủy">Hủy</Option>
        </Select>
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredBookings}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="Đánh giá dịch vụ"
        open={reviewModalVisible}
        onOk={() => reviewForm.submit()}
        onCancel={() => {
          setReviewModalVisible(false);
          setSelectedBooking(null);
          reviewForm.resetFields();
        }}
      >
        <Form form={reviewForm} layout="vertical" onFinish={handleReview}>
          <Form.Item
            name="rating"
            label="Đánh giá"
            rules={[{ required: true, message: 'Vui lòng chọn đánh giá' }]}
          >
            <Rate />
          </Form.Item>
          <Form.Item
            name="comment"
            label="Bình luận"
          >
            <Input.TextArea rows={4} placeholder="Nhập bình luận của bạn..." />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default BookingManagement;