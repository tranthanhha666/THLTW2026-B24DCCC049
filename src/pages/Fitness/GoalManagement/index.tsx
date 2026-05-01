import React, { useEffect, useState } from 'react';
import {
  Button,
  Drawer,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  message,
  Space,
  Popconfirm,
  Row,
  Col,
  Card,
  Progress,
  Tag,
  Segmented,
  Empty,
  Spin,
} from 'antd';
import { PlusOutlined, DeleteOutlined, CalendarOutlined, BgColorsOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { Goal, GoalType, GoalStatus } from '@/models/fitness';
import * as fitnessService from '@/services/fitness';
import styles from './style.less';

type GoalFormData = Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>;

const GoalManagement: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<GoalStatus | 'All'>('All');
  const [form] = Form.useForm();

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      setLoading(true);
      const res = await fitnessService.queryGoals();
      setGoals(res.data || []);
    } catch (error) {
      message.error('Failed to fetch goals');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDrawer = (record?: Goal) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue({
        ...record,
        deadline: dayjs(record.deadline),
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setDrawerVisible(true);
  };

  const handleCloseDrawer = () => {
    setDrawerVisible(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleSubmit = async (values: any) => {
    try {
      const data: GoalFormData = {
        ...values,
        deadline: values.deadline.format('YYYY-MM-DD'),
      };

      if (editingId) {
        await fitnessService.updateGoal(editingId, data);
        message.success('Goal updated successfully');
      } else {
        await fitnessService.createGoal(data);
        message.success('Goal added successfully');
      }

      handleCloseDrawer();
      fetchGoals();
    } catch (error) {
      message.error('Failed to save goal');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fitnessService.deleteGoal(id);
      message.success('Goal deleted successfully');
      fetchGoals();
    } catch (error) {
      message.error('Failed to delete goal');
    }
  };

  const handleUpdateProgress = async (id: string, currentValue: number) => {
    try {
      await fitnessService.updateGoal(id, { currentValue });
      message.success('Progress updated');
      fetchGoals();
    } catch (error) {
      message.error('Failed to update progress');
    }
  };

  const getStatusColor = (status: GoalStatus): string => {
    switch (status) {
      case 'Achieved':
        return 'green';
      case 'InProgress':
        return 'blue';
      case 'Cancelled':
        return 'red';
      default:
        return 'default';
    }
  };

  const filteredGoals =
    statusFilter === 'All'
      ? goals
      : goals.filter((goal) => goal.status === statusFilter);

  return (
    <div className={styles.goalManagementContainer}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <h2>Goal Management</h2>
        </Col>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenDrawer()}>
            Add Goal
          </Button>
        </Col>
      </Row>
      <Row style={{ marginBottom: 24 }}>
        <Col>
          <Segmented
            value={statusFilter}
            onChange={(value) => setStatusFilter(value as any)}
            options={[
              { label: 'All', value: 'All' },
              { label: 'In Progress', value: 'InProgress' },
              { label: 'Achieved', value: 'Achieved' },
              { label: 'Cancelled', value: 'Cancelled' },
            ]}
          />
        </Col>
      </Row>
      <Spin spinning={loading}>
        {filteredGoals.length > 0 ? (
          <Row gutter={[16, 16]}>
            {filteredGoals.map((goal) => {
              const percentage = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
              const daysLeft = dayjs(goal.deadline).diff(dayjs(), 'day');

              return (
                <Col xs={24} sm={12} lg={8} key={goal.id}>
                  <Card className={styles.goalCard}>
                    <div className={styles.goalHeader}>
                      <div>
                        <h3>{goal.name}</h3>
                        <Tag color={getStatusColor(goal.status)}>{goal.status}</Tag>
                      </div>
                      <Popconfirm
                        title="Delete Goal"
                        description="Are you sure you want to delete this goal?"
                        onConfirm={() => handleDelete(goal.id)}
                        okText="Yes"
                        cancelText="No"
                      >
                        <Button danger icon={<DeleteOutlined />} size="small" />
                      </Popconfirm>
                    </div>

                    <div className={styles.goalType}>
                      <Tag color="blue">{goal.type}</Tag>
                    </div>

                    <div className={styles.goalValues}>
                      <div className={styles.valueItem}>
                        <span className={styles.label}>Current Value</span>
                        <div className={styles.inlineEdit}>
                          <InputNumber
                            value={goal.currentValue}
                            onChange={(value) => handleUpdateProgress(goal.id, value || 0)}
                            min={0}
                            step={0.1}
                            size="small"
                            style={{ width: '80px' }}
                          />
                          <span className={styles.unit}>{goal.unit || ''}</span>
                        </div>
                      </div>
                      <div className={styles.valueItem}>
                        <span className={styles.label}>Target Value</span>
                        <span className={styles.value}>
                          {goal.targetValue} {goal.unit || ''}
                        </span>
                      </div>
                    </div>

                    <div className={styles.progressSection}>
                      <div style={{ marginBottom: 8 }}>
                        <span className={styles.label}>{percentage}% Complete</span>
                      </div>
                      <Progress percent={percentage} status={percentage === 100 ? 'success' : 'active'} />
                    </div>

                    <div className={styles.deadline}>
                      <CalendarOutlined />
                      <span>
                        {daysLeft > 0
                          ? `${daysLeft} days left`
                          : daysLeft === 0
                          ? 'Today is the deadline'
                          : 'Deadline passed'}
                      </span>
                    </div>

                    <Button
                      type="link"
                      block
                      style={{ marginTop: 12 }}
                      onClick={() => handleOpenDrawer(goal)}
                    >
                      Edit Goal
                    </Button>
                  </Card>
                </Col>
              );
            })}
          </Row>
        ) : (
          <Empty description="No goals found" />
        )}
      </Spin>
      <Drawer
        title={editingId ? 'Edit Goal' : 'Add Goal'}
        placement="right"
        onClose={handleCloseDrawer}
        open={drawerVisible}
        width={400}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="name"
            label="Goal Name"
            rules={[{ required: true, message: 'Please enter goal name' }]}
          >
            <Input placeholder="e.g., Lose 5kg" />
          </Form.Item>

          <Form.Item
            name="type"
            label="Goal Type"
            rules={[{ required: true, message: 'Please select goal type' }]}
          >
            <Select
              options={[
                { label: 'Weight Loss', value: 'WeightLoss' },
                { label: 'Muscle Gain', value: 'MuscleGain' },
                { label: 'Endurance', value: 'Endurance' },
                { label: 'Other', value: 'Other' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="targetValue"
            label="Target Value"
            rules={[{ required: true, message: 'Please enter target value' }]}
          >
            <InputNumber step={0.1} min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="currentValue"
            label="Current Value"
            rules={[{ required: true, message: 'Please enter current value' }]}
          >
            <InputNumber step={0.1} min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="unit" label="Unit (optional)">
            <Input placeholder="e.g., kg, min, times" />
          </Form.Item>

          <Form.Item
            name="deadline"
            label="Deadline"
            rules={[{ required: true, message: 'Please select deadline' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select
              options={[
                { label: 'In Progress', value: 'InProgress' },
                { label: 'Achieved', value: 'Achieved' },
                { label: 'Cancelled', value: 'Cancelled' },
              ]}
            />
          </Form.Item>

          <Form.Item>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={handleCloseDrawer}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Save
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
};

export default GoalManagement;
