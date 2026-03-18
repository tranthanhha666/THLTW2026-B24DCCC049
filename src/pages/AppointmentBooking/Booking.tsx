import { Form, Input, Select, Button, DatePicker, TimePicker, message, Card } from 'antd';
import { useModel } from 'umi';
import { useState } from 'react';
import { Booking } from '@/types';
import dayjs from 'dayjs';

const { Option } = Select;

const BookingPage: React.FC = () => {
  const { services, staff, bookings, setBookings } = useModel('store');
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const values = await form.validateFields();
      const selectedService = services.find(s => s.id === values.serviceId);
      const selectedStaff = staff.find(s => s.id === values.staffId);

      if (!selectedService || !selectedStaff) {
        message.error('Dịch vụ hoặc nhân viên không hợp lệ');
        return;
      }

      // Check if staff is available on selected date and time
      const bookingDate = values.date.format('YYYY-MM-DD');
      const bookingTime = values.time.format('HH:mm');
      const dayOfWeek = dayjs(bookingDate).format('dddd');

      const staffSchedule = selectedStaff.schedule.find(s => s.day === dayOfWeek);
      if (!staffSchedule) {
        message.error('Nhân viên không làm việc vào ngày này');
        return;
      }

      if (bookingTime < staffSchedule.startTime || bookingTime > staffSchedule.endTime) {
        message.error('Thời gian không nằm trong lịch làm việc của nhân viên');
        return;
      }

      // Check if staff has reached max customers per day
      const sameDayBookings = bookings.filter(
        b => b.staffId === values.staffId && b.date === bookingDate && b.status !== 'Hủy'
      );
      if (sameDayBookings.length >= selectedStaff.maxCustomersPerDay) {
        message.error('Nhân viên đã đạt giới hạn khách hàng trong ngày');
        return;
      }

      // Check for time conflicts
      const bookingEndTime = dayjs(`${bookingDate} ${bookingTime}`).add(selectedService.duration, 'minute');
      const hasConflict = sameDayBookings.some(b => {
        const existingStart = dayjs(`${b.date} ${b.time}`);
        const existingEnd = existingStart.add(services.find(s => s.id === b.serviceId)?.duration || 0, 'minute');
        const newStart = dayjs(`${bookingDate} ${bookingTime}`);
        return (newStart.isBefore(existingEnd) && bookingEndTime.isAfter(existingStart));
      });

      if (hasConflict) {
        message.error('Thời gian này đã có lịch hẹn khác');
        return;
      }

      const newBooking: Booking = {
        id: Date.now().toString(),
        customerName: values.customerName,
        phone: values.phone,
        serviceId: values.serviceId,
        staffId: values.staffId,
        date: bookingDate,
        time: bookingTime,
        status: 'Chờ duyệt',
        createdAt: new Date().toISOString(),
      };

      setBookings([...bookings, newBooking]);
      message.success('Đặt lịch hẹn thành công!');
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const disabledDate = (current: dayjs.Dayjs) => {
    return current && current < dayjs().startOf('day');
  };

  return (
    <Card title="Đặt lịch hẹn" style={{ maxWidth: 600, margin: '0 auto' }}>
      <Form form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item
          name="customerName"
          label="Tên khách hàng"
          rules={[{ required: true, message: 'Vui lòng nhập tên khách hàng' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Số điện thoại"
          rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="serviceId"
          label="Dịch vụ"
          rules={[{ required: true, message: 'Vui lòng chọn dịch vụ' }]}
        >
          <Select placeholder="Chọn dịch vụ">
            {services.map(service => (
              <Option key={service.id} value={service.id}>
                {service.name} - {service.price.toLocaleString()} VNĐ ({service.duration} phút)
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="staffId"
          label="Nhân viên"
          rules={[{ required: true, message: 'Vui lòng chọn nhân viên' }]}
        >
          <Select placeholder="Chọn nhân viên">
            {staff.map(s => (
              <Option key={s.id} value={s.id}>
                {s.name}
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="date"
          label="Ngày"
          rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
        >
          <DatePicker
            disabledDate={disabledDate}
            format="YYYY-MM-DD"
            style={{ width: '100%' }}
          />
        </Form.Item>

        <Form.Item
          name="time"
          label="Giờ"
          rules={[{ required: true, message: 'Vui lòng chọn giờ' }]}
        >
          <TimePicker format="HH:mm" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Đặt lịch hẹn
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default BookingPage;