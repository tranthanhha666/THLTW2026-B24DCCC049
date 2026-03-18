import { Table, Button, Space, Rate, Modal, Form, Input, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useState } from 'react';
import { Review } from '@/types';

const Reviews: React.FC = () => {
  const { reviews, setReviews, bookings, services, staff } = useModel('store');
  const [replyModalVisible, setReplyModalVisible] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [replyForm] = Form.useForm();

  const handleReply = async () => {
    try {
      const values = await replyForm.validateFields();
      if (selectedReview) {
        setReviews(reviews.map(r =>
          r.id === selectedReview.id
            ? { ...r, staffReply: values.staffReply }
            : r
        ));
        message.success('Phản hồi thành công');
        setReplyModalVisible(false);
        replyForm.resetFields();
        setSelectedReview(null);
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const columns: ColumnsType<Review> = [
    {
      title: 'Khách hàng',
      render: (_, record) => {
        const booking = bookings.find(b => b.id === record.bookingId);
        return booking?.customerName;
      },
    },
    {
      title: 'Dịch vụ',
      render: (_, record) => {
        const booking = bookings.find(b => b.id === record.bookingId);
        const service = booking ? services.find(s => s.id === booking.serviceId) : null;
        return service?.name;
      },
    },
    {
      title: 'Nhân viên',
      render: (_, record) => {
        const booking = bookings.find(b => b.id === record.bookingId);
        const staffMember = booking ? staff.find(s => s.id === booking.staffId) : null;
        return staffMember?.name;
      },
    },
    {
      title: 'Đánh giá',
      dataIndex: 'rating',
      render: (rating: number) => <Rate disabled defaultValue={rating} />,
    },
    {
      title: 'Bình luận',
      dataIndex: 'comment',
      ellipsis: true,
    },
    {
      title: 'Phản hồi',
      dataIndex: 'staffReply',
      ellipsis: true,
    },
    {
      title: 'Thao tác',
      render: (_, record) => (
        <Button
          type="link"
          onClick={() => {
            setSelectedReview(record);
            replyForm.setFieldsValue({ staffReply: record.staffReply || '' });
            setReplyModalVisible(true);
          }}
        >
          Phản hồi
        </Button>
      ),
    },
  ];

  // Calculate average ratings for staff
  const staffRatings = staff.map(s => {
    const staffReviews = reviews.filter(r => {
      const booking = bookings.find(b => b.id === r.bookingId);
      return booking?.staffId === s.id;
    });
    const avgRating = staffReviews.length > 0
      ? staffReviews.reduce((sum, r) => sum + r.rating, 0) / staffReviews.length
      : 0;
    return { ...s, avgRating, reviewCount: staffReviews.length };
  });

  return (
    <>
      <div style={{ marginBottom: 24 }}>
        <h3>Đánh giá trung bình nhân viên</h3>
        {staffRatings.map(s => (
          <div key={s.id} style={{ marginBottom: 8 }}>
            {s.name}: <Rate disabled value={Math.round(s.avgRating)} /> ({s.avgRating.toFixed(1)}) - {s.reviewCount} đánh giá
          </div>
        ))}
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={reviews}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title="Phản hồi đánh giá"
        open={replyModalVisible}
        onOk={handleReply}
        onCancel={() => {
          setReplyModalVisible(false);
          setSelectedReview(null);
          replyForm.resetFields();
        }}
      >
        <Form form={replyForm} layout="vertical">
          <Form.Item
            name="staffReply"
            label="Phản hồi"
          >
            <Input.TextArea rows={4} placeholder="Nhập phản hồi của nhân viên..." />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default Reviews;