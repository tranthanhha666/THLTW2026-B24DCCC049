import { Card, Col, Row, Statistic, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import { ColumnChart } from '@/components/Chart';

const StatisticsPage = () => {
	const { danhSach: clubs, getModel: getClubs } = useModel('club.club');
	const { danhSach: registrations, getModel: getRegistrations } = useModel('registration');
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			setLoading(true);
			try {
				await Promise.all([getClubs(), getRegistrations()]);
			} catch (err) {
				console.log(err);
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, []);

	// Calculate statistics
	const totalClubs = clubs?.length || 0;
	const totalRegistrations = registrations?.length || 0;
	const pendingCount = registrations?.filter((r) => r.trangThai === 'Pending').length || 0;
	const approvedCount = registrations?.filter((r) => r.trangThai === 'Approved').length || 0;
	const rejectedCount = registrations?.filter((r) => r.trangThai === 'Rejected').length || 0;

	// Prepare data for ColumnChart
	const chartData = clubs?.map((club) => {
		const clubRegistrations = registrations?.filter((r) => r.clb === club._id) || [];
		return {
			club: club.ten,
			Pending: clubRegistrations.filter((r) => r.trangThai === 'Pending').length,
			Approved: clubRegistrations.filter((r) => r.trangThai === 'Approved').length,
			Rejected: clubRegistrations.filter((r) => r.trangThai === 'Rejected').length,
		};
	}) || [];

	const chartXAxis = chartData.map((d) => d.club);
	const chartYAxis = [
		chartData.map((d) => d.Pending),
		chartData.map((d) => d.Approved),
		chartData.map((d) => d.Rejected),
	];
	const chartYLabel = ['Pending', 'Approved', 'Rejected'];

	return (
		<Spin spinning={loading}>
			<div style={{ padding: '24px' }}>
				<h1>Báo cáo và Thống kê</h1>

				{/* Summary Section */}
				<Card style={{ marginBottom: '24px' }}>
					<Row gutter={[16, 16]}>
						<Col xs={24} sm={12} md={6}>
							<Statistic
								title="Tổng câu lạc bộ"
								value={totalClubs}
								valueStyle={{ color: '#1890ff' }}
							/>
						</Col>
						<Col xs={24} sm={12} md={6}>
							<Statistic
								title="Tổng đơn đăng ký"
								value={totalRegistrations}
								valueStyle={{ color: '#722ed1' }}
							/>
						</Col>
						<Col xs={24} sm={12} md={6}>
							<Statistic
								title="Chờ duyệt"
								value={pendingCount}
								valueStyle={{ color: '#faad14' }}
							/>
						</Col>
						<Col xs={24} sm={12} md={6}>
							<Statistic
								title="Đã duyệt"
								value={approvedCount}
								valueStyle={{ color: '#52c41a' }}
							/>
						</Col>
						<Col xs={24} sm={12} md={6}>
							<Statistic
								title="Bị từ chối"
								value={rejectedCount}
								valueStyle={{ color: '#f5222d' }}
							/>
						</Col>
					</Row>
				</Card>

				{/* Chart Section */}
				<Card title="Số đơn đăng ký theo câu lạc bộ">
					<div style={{ height: '400px' }}>
						<ColumnChart
							xAxis={chartXAxis}
							yAxis={chartYAxis}
							yLabel={chartYLabel}
							colors={['#faad14', '#52c41a', '#f5222d']}
							height={350}
						/>
					</div>
				</Card>

				{/* Detailed Stats Section */}
				<Card title="Chi tiết theo câu lạc bộ" style={{ marginTop: '24px' }}>
					<Row gutter={[16, 16]}>
						{clubs?.map((club) => {
							const clubRegistrations = registrations?.filter((r) => r.clb === club._id) || [];
							const pending = clubRegistrations.filter((r) => r.trangThai === 'Pending').length;
							const approved = clubRegistrations.filter((r) => r.trangThai === 'Approved')
								.length;
							const rejected = clubRegistrations.filter((r) => r.trangThai === 'Rejected')
								.length;
							const total = clubRegistrations.length;

							return (
								<Col key={club._id} xs={24} sm={12} md={8} lg={6}>
									<Card
										size="small"
										style={{
											borderLeft: `4px solid ${club.hoatDong ? '#52c41a' : '#d9d9d9'}`,
										}}
									>
										<p style={{ marginBottom: '8px', fontWeight: 'bold' }}>{club.ten}</p>
										<p style={{ marginBottom: '4px', fontSize: '12px', color: '#666' }}>
											Tổng: <strong>{total}</strong>
										</p>
										<p style={{ marginBottom: '4px', fontSize: '12px', color: '#faad14' }}>
											Chờ duyệt: <strong>{pending}</strong>
										</p>
										<p style={{ marginBottom: '4px', fontSize: '12px', color: '#52c41a' }}>
											Đã duyệt: <strong>{approved}</strong>
										</p>
										<p style={{ marginBottom: '0', fontSize: '12px', color: '#f5222d' }}>
											Từ chối: <strong>{rejected}</strong>
										</p>
									</Card>
								</Col>
							);
						})}
					</Row>
				</Card>
			</div>
		</Spin>
	);
};

export default StatisticsPage;
