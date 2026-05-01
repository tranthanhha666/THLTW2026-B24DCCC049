import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Timeline, Empty, Spin, message } from 'antd';
import {
  FireOutlined,
  CalendarOutlined,
  TrophyOutlined,
  LineChartOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { LineChart, ColumnChart } from '@/components/Chart';
import type {
  DashboardStats,
  WorkoutByWeekData,
  WeightTrendData,
  Workout,
} from '@/models/fitness';
import * as fitnessService from '@/services/fitness';
import styles from './style.less';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [workoutsByWeek, setWorkoutsByWeek] = useState<WorkoutByWeekData[]>([]);
  const [weightTrend, setWeightTrend] = useState<WeightTrendData[]>([]);
  const [recentWorkouts, setRecentWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, weekRes, trendRes, recentRes] = await Promise.all([
        fitnessService.getDashboardStats(),
        fitnessService.getWorkoutsByWeek(),
        fitnessService.getWeightTrend(),
        fitnessService.getRecentWorkouts(5),
      ]);

      setStats(statsRes.data);
      setWorkoutsByWeek(weekRes.data || []);
      setWeightTrend(trendRes.data || []);
      setRecentWorkouts(recentRes.data || []);
    } catch (error) {
      message.error('Failed to fetch dashboard data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.spinContainer}>
        <Spin />
      </div>
    );
  }

  return (
    <div className={styles.dashboardContainer}>
      <Row gutter={[16, 16]} className={styles.statsRow}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Workouts This Month"
              value={stats?.totalWorkoutsThisMonth || 0}
              prefix={<CalendarOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Total Calories Burned"
              value={stats?.totalCaloriesBurned || 0}
              suffix="kcal"
              prefix={<FireOutlined />}
              valueStyle={{ color: '#ff7a45' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Consecutive Days"
              value={stats?.consecutiveDaysStreak || 0}
              suffix="days"
              prefix={<TrophyOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Goal Completion"
              value={stats?.goalCompletionPercentage || 0}
              suffix="%"
              prefix={<LineChartOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>
      <Row gutter={[16, 16]} className={styles.chartsRow}>
        <Col xs={24} lg={12}>
          <Card title="Workouts by Week" className={styles.chartCard}>
            {workoutsByWeek && workoutsByWeek.length > 0 ? (
              <ColumnChart
                data={workoutsByWeek}
                xField="week"
                yField="workouts"
                seriesField="week"
              />
            ) : (
              <Empty />
            )}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="Weight Trend" className={styles.chartCard}>
            {weightTrend && weightTrend.length > 0 ? (
              <LineChart
                data={weightTrend}
                xField="date"
                yField="weight"
                seriesField="weight"
              />
            ) : (
              <Empty />
            )}
          </Card>
        </Col>
      </Row>
      <Row gutter={[16, 16]} className={styles.timelineRow}>
        <Col xs={24}>
          <Card title="Recent 5 Workouts" className={styles.timelineCard}>
            {recentWorkouts && recentWorkouts.length > 0 ? (
              <Timeline
                items={recentWorkouts.map((workout) => ({
                  color: workout.status === 'Completed' ? 'green' : 'red',
                  label: (
                    <span className={styles.timelineDate}>
                      {dayjs(workout.date).format('YYYY-MM-DD')}
                    </span>
                  ),
                  children: (
                    <div className={styles.timelineContent}>
                      <p>
                        <strong>{workout.type}</strong> • {workout.duration} min
                      </p>
                      <p>Calories: {workout.caloriesBurned} kcal</p>
                      {workout.notes && <p>Notes: {workout.notes}</p>}
                    </div>
                  ),
                }))}
              />
            ) : (
              <Empty />
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
