import React, { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  InputNumber,
  DatePicker,
  message,
  Space,
  Popconfirm,
  Card,
  Row,
  Col,
  Tag,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { ColumnsType } from 'antd/es/table';
import type { HealthMetric, BMICategory } from '@/models/fitness';
import * as fitnessService from '@/services/fitness';
import styles from './style.less';

type HealthMetricFormData = Omit<HealthMetric, 'id' | 'createdAt' | 'updatedAt' | 'bmi'>;

const getBMICategory = (bmi: number): BMICategory => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

const getBMIColor = (bmi: number): string => {
  if (bmi < 18.5) return 'blue';
  if (bmi < 25) return 'green';
  if (bmi < 30) return 'gold';
  return 'red';
};

const HealthMetrics: React.FC = () => {
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      setLoading(true);
      const res = await fitnessService.queryHealthMetrics();
      setMetrics(res.data || []);
    } catch (error) {
      message.error('Failed to fetch health metrics');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (record?: HealthMetric) => {
    if (record) {
      setEditingId(record.id);
      form.setFieldsValue({
        ...record,
        date: dayjs(record.date),
      });
    } else {
      setEditingId(null);
      form.resetFields();
    }
    setVisible(true);
  };

  const handleCloseModal = () => {
    setVisible(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleSubmit = async (values: any) => {
    try {
      const data: HealthMetricFormData = {
        ...values,
        date: values.date.format('YYYY-MM-DD'),
      };

      if (editingId) {
        await fitnessService.updateHealthMetric(editingId, data);
        message.success('Health metric updated successfully');
      } else {
        await fitnessService.createHealthMetric(data);
        message.success('Health metric added successfully');
      }

      handleCloseModal();
      fetchMetrics();
    } catch (error) {
      message.error('Failed to save health metric');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fitnessService.deleteHealthMetric(id);
      message.success('Health metric deleted successfully');
      fetchMetrics();
    } catch (error) {
      message.error('Failed to delete health metric');
    }
  };

  const columns: ColumnsType<HealthMetric> = [
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD'),
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
    },
    {
      title: 'Weight (kg)',
      dataIndex: 'weight',
      key: 'weight',
      render: (weight: number) => weight.toFixed(1),
      sorter: (a, b) => a.weight - b.weight,
    },
    {
      title: 'Height (cm)',
      dataIndex: 'height',
      key: 'height',
      render: (height: number) => height.toFixed(1),
    },
    {
      title: 'BMI',
      dataIndex: 'bmi',
      key: 'bmi',
      render: (bmi: number) => {
        if (!bmi) return '-';
        const category = getBMICategory(bmi);
        const color = getBMIColor(bmi);
        return (
          <span>
            {bmi.toFixed(1)} <Tag color={color}>{category}</Tag>
          </span>
        );
      },
      sorter: (a, b) => (a.bmi || 0) - (b.bmi || 0),
    },
    {
      title: 'Resting Heart Rate (bpm)',
      dataIndex: 'restingHeartRate',
      key: 'restingHeartRate',
      sorter: (a, b) => a.restingHeartRate - b.restingHeartRate,
    },
    {
      title: 'Sleep Hours',
      dataIndex: 'sleepHours',
      key: 'sleepHours',
      render: (hours: number) => `${hours.toFixed(1)} h`,
      sorter: (a, b) => a.sleepHours - b.sleepHours,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleOpenModal(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete Metric"
            description="Are you sure you want to delete this metric?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger icon={<DeleteOutlined />} size="small">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.healthMetricsContainer}>
      <Card>
        {/* Header */}
        <Row style={{ marginBottom: 24 }}>
          <Col span={24} style={{ textAlign: 'right' }}>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
              Add Health Metric
            </Button>
          </Col>
        </Row>
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24} sm={12} lg={6}>
            <div className={styles.bmiGuide}>
              <Tag color="blue">Underweight</Tag>
              <span>&lt; 18.5</span>
            </div>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <div className={styles.bmiGuide}>
              <Tag color="green">Normal</Tag>
              <span>18.5 - 24.9</span>
            </div>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <div className={styles.bmiGuide}>
              <Tag color="gold">Overweight</Tag>
              <span>25 - 29.9</span>
            </div>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <div className={styles.bmiGuide}>
              <Tag color="red">Obese</Tag>
              <span>≥ 30</span>
            </div>
          </Col>
        </Row>
        <Table
          columns={columns}
          dataSource={metrics}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>
      <Modal
        title={editingId ? 'Edit Health Metric' : 'Add Health Metric'}
        open={visible}
        onCancel={handleCloseModal}
        footer={null}
        width={600}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="date"
            label="Date"
            rules={[{ required: true, message: 'Please select date' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="weight"
            label="Weight (kg)"
            rules={[{ required: true, message: 'Please enter weight' }]}
          >
            <InputNumber step={0.1} min={0} max={200} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="height"
            label="Height (cm)"
            rules={[{ required: true, message: 'Please enter height' }]}
          >
            <InputNumber step={0.1} min={0} max={300} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="restingHeartRate"
            label="Resting Heart Rate (bpm)"
            rules={[{ required: true, message: 'Please enter heart rate' }]}
          >
            <InputNumber min={0} max={200} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="sleepHours"
            label="Sleep Hours"
            rules={[{ required: true, message: 'Please enter sleep hours' }]}
          >
            <InputNumber step={0.5} min={0} max={24} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item>
            <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
              <Button onClick={handleCloseModal}>Cancel</Button>
              <Button type="primary" htmlType="submit">
                Save
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default HealthMetrics;
