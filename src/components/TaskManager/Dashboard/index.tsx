import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, FileTextOutlined } from '@ant-design/icons';
import styles from './index.less';
import taskManagerService from '@/services/taskmanager';
import { TaskStats } from '@/models/taskmanager';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<TaskStats>({
    total: 0,
    completed: 0,
    overdue: 0,
    inProgress: 0,
  });

  useEffect(() => {
    const loadStats = () => {
      const taskStats = taskManagerService.getTaskStats();
      setStats(taskStats);
    };

    loadStats();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'taskmanager_tasks') {
        loadStats();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className={styles.dashboard}>
      <h1>Task Manager Dashboard</h1>
      
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Total Tasks"
              value={stats.total}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="In Progress"
              value={stats.inProgress}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Completed"
              value={stats.completed}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Overdue"
              value={stats.overdue}
              suffix="%"
              valueStyle={{ color: stats.overdue > 0 ? '#ff4d4f' : '#52c41a' }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={12}>
          <Card title="Completion Rate" className={styles.rateCard}>
            <div className={styles.rateCircle}>
              <div className={styles.rateValue}>{completionRate}%</div>
              <div className={styles.rateLabel}>of all tasks completed</div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Task Status Breakdown" className={styles.breakdownCard}>
            <div className={styles.breakdown}>
              <div className={styles.breakdownItem}>
                <span className={styles.statusTodo}>To Do</span>
                <span className={styles.count}>{stats.total - stats.completed - stats.inProgress}</span>
              </div>
              <div className={styles.breakdownItem}>
                <span className={styles.statusInProgress}>In Progress</span>
                <span className={styles.count}>{stats.inProgress}</span>
              </div>
              <div className={styles.breakdownItem}>
                <span className={styles.statusDone}>Done</span>
                <span className={styles.count}>{stats.completed}</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
