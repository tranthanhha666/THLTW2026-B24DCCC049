import { Card, Row, Col, Statistic, Table, DatePicker } from 'antd';
import { useModel } from 'umi';
import { useMemo, useState } from 'react';
import { Booking } from '@/types';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

const Reports: React.FC = () => {
  const { bookings, services, staff } = useModel('store');
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs] | null>(null);

  const filteredBookings = useMemo(() => {
    if (!dateRange) return bookings;
    const [start, end] = dateRange;
    return bookings.filter(b => {
      const bookingDate = dayjs(b.date);
      return bookingDate.isAfter(start.subtract(1, 'day')) && bookingDate.isBefore(end.add(1, 'day'));
    });
  }, [bookings, dateRange]);

  // Statistics
  const totalBookings = filteredBookings.length;
  const completedBookings = filteredBookings.filter(b => b.status === 'Hoàn thành').length;
  const totalRevenue = filteredBookings
    .filter(b => b.status === 'Hoàn thành')
    .reduce((sum, b) => {
      const service = services.find(s => s.id === b.serviceId);
      return sum + (service?.price || 0);
    }, 0);

  // Bookings by date
  const bookingsByDate = useMemo(() => {
    const grouped: { [key: string]: number } = {};
    filteredBookings.forEach(b => {
      grouped[b.date] = (grouped[b.date] || 0) + 1;
    });
    return Object.entries(grouped).map(([date, count]) => ({ date, count }));
  }, [filteredBookings]);

  // Revenue by service
  const revenueByService = useMemo(() => {
    const grouped: { [key: string]: number } = {};
    filteredBookings.filter(b => b.status === 'Hoàn thành').forEach(b => {
      const service = services.find(s => s.id === b.serviceId);
      if (service) {
        grouped[service.name] = (grouped[service.name] || 0) + service.price;
      }
    });
    return Object.entries(grouped).map(([service, revenue]) => ({ service, revenue }));
  }, [filteredBookings, services]);

  // Revenue by staff
  const revenueByStaff = useMemo(() => {
    const grouped: { [key: string]: number } = {};
    filteredBookings.filter(b => b.status === 'Hoàn thành').forEach(b => {
      const staffMember = staff.find(s => s.id === b.staffId);
      const service = services.find(s => s.id === b.serviceId);
      if (staffMember && service) {
        grouped[staffMember.name] = (grouped[staffMember.name] || 0) + service.price;
      }
    });
    return Object.entries(grouped).map(([staff, revenue]) => ({ staff, revenue }));
  }, [filteredBookings, staff, services]);

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic title="Tổng lịch hẹn" value={totalBookings} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Đã hoàn thành" value={completedBookings} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Tỷ lệ hoàn thành" value={`${((completedBookings / totalBookings) * 100).toFixed(1)}%`} />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic title="Doanh thu" value={totalRevenue.toLocaleString()} suffix="VNĐ" />
          </Card>
        </Col>
      </Row>

      <Card title="Lọc theo khoảng thời gian" style={{ marginBottom: 24 }}>
        <RangePicker
          onChange={(dates) => setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs] | null)}
          format="YYYY-MM-DD"
        />
      </Card>

      <Row gutter={16}>
        <Col span={8}>
          <Card title="Lịch hẹn theo ngày">
            <Table
              size="small"
              columns={[
                { title: 'Ngày', dataIndex: 'date' },
                { title: 'Số lịch hẹn', dataIndex: 'count' },
              ]}
              dataSource={bookingsByDate}
              pagination={false}
              rowKey="date"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Doanh thu theo dịch vụ">
            <Table
              size="small"
              columns={[
                { title: 'Dịch vụ', dataIndex: 'service' },
                { title: 'Doanh thu', dataIndex: 'revenue', render: (v) => v.toLocaleString() + ' VNĐ' },
              ]}
              dataSource={revenueByService}
              pagination={false}
              rowKey="service"
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card title="Doanh thu theo nhân viên">
            <Table
              size="small"
              columns={[
                { title: 'Nhân viên', dataIndex: 'staff' },
                { title: 'Doanh thu', dataIndex: 'revenue', render: (v) => v.toLocaleString() + ' VNĐ' },
              ]}
              dataSource={revenueByStaff}
              pagination={false}
              rowKey="staff"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Reports;