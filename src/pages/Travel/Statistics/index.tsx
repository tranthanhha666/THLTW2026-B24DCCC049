import React, { useEffect, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Statistic,
  Spin,
  message,
  Table,
  Tag,
  Empty,
} from 'antd';
import {
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { PageContainer } from '@ant-design/pro-layout';
import { useBudgetService } from '@/services/Travel/budget';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const Statistics: React.FC = () => {
  const [statistics, setStatistics] = useState<Travel.IStatistics | null>(null);
  const [loading, setLoading] = useState(false);

  const service = useBudgetService();

  const fetchStatistics = async () => {
    setLoading(true);
    try {
      const result = await service.getStatistics();
      setStatistics(result);
    } catch (error) {
      message.error('Tải thống kê thất bại');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistics();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Spin size="large" tip="Đang tải..." />
      </div>
    );
  }

  if (!statistics) {
    return <Empty description="Không có dữ liệu thống kê" />;
  }

  // Prepare data for charts
  const itinerariesByMonthData = statistics.itinerariesByMonth.map(item => ({
    name: item.month,
    count: item.count,
  }));

  const expenseByCategoryData = Object.entries(statistics.expenseByCategory).map(
    ([category, amount]) => ({
      name: getCategoryLabel(category),
      value: amount,
    }),
  );

  // const popularDestinationsData = statistics.popularDestinations.map(item => ({
  //   name: item.name,
  //   count: item.count,
  // }));

  function getCategoryLabel(category: string): string {
    const labels: Record<string, string> = {
      food: 'Ăn uống',
      accommodation: 'Lưu trú',
      transport: 'Di chuyển',
      activity: 'Hoạt động',
      other: 'Khác',
    };
    return labels[category] || category;
  }

  return (
    <PageContainer>
      {/* Key Metrics */}
      <Row gutter={16} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Tổng lịch trình"
              value={statistics.totalItineraries}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Tổng doanh thu"
              value={statistics.revenue}
              suffix="đ"
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Trung bình lịch trình/tháng"
              value={
                statistics.itinerariesByMonth.length > 0
                  ? Math.round(
                      statistics.totalItineraries / statistics.itinerariesByMonth.length,
                    )
                  : 0
              }
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Điểm đến phổ biến"
              value={statistics.popularDestinations.length}
              valueStyle={{ color: '#eb2f96' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Charts */}
      <Row gutter={16} style={{ marginBottom: '24px' }}>
        {/* Itineraries by Month */}
        <Col xs={24} lg={12}>
          <Card title="Lịch trình theo tháng">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={itinerariesByMonthData}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <RechartsTooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                  name="Số lịch trình"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Expense by Category */}
        <Col xs={24} lg={12}>
          <Card title="Chi phí theo hạng mục">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseByCategoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }: any) => `${name}: ${value.toLocaleString()}đ`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {expenseByCategoryData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip formatter={(value: any) => value?.toLocaleString?.() + 'đ' || value} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>

      {/* Popular Destinations Table */}
      <Card title="Điểm đến phổ biến">
        <Table
          columns={[
            {
              title: 'Tên điểm đến',
              dataIndex: 'name',
              key: 'name',
            },
            {
              title: 'Số lần được chọn',
              dataIndex: 'count',
              key: 'count',
              render: (text: number) => <Tag color="blue">{text}</Tag>,
            },
          ]}
          dataSource={statistics.popularDestinations.map((item, index) => ({
            ...item,
            key: index,
          }))}
          pagination={false}
        />
      </Card>

      {/* Expense by Category Details */}
      <Card title="Chi dụ theo hạng mục" style={{ marginTop: '24px' }}>
        <Row gutter={16}>
          {Object.entries(statistics.expenseByCategory).map(([category, amount]) => (
            <Col xs={24} sm={12} md={8} lg={6} key={category}>
              <Card>
                <Statistic
                  title={getCategoryLabel(category)}
                  value={amount}
                  suffix="đ"
                />
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </PageContainer>
  );
};

export default Statistics;
