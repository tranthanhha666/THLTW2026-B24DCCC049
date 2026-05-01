import React, { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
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
import type { Workout, WorkoutType, WorkoutStatus } from '@/models/fitness';
import * as fitnessService from '@/services/fitness';
import styles from './style.less';

type WorkoutFormData = Omit<Workout, 'id' | 'createdAt' | 'updatedAt'>;

const WorkoutDiary: React.FC = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState<WorkoutType | null>(null);
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null]>([null, null]);

  useEffect(() => {
    fetchWorkouts();
  }, []);

  const fetchWorkouts = async () => {
    try {
      setLoading(true);
      const res = await fitnessService.queryWorkouts();
      setWorkouts(res.data || []);
    } catch (error) {
      message.error('Failed to fetch workouts');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (record?: Workout) => {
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
      const data: WorkoutFormData = {
        ...values,
        date: values.date.format('YYYY-MM-DD'),
      };

      if (editingId) {
        await fitnessService.updateWorkout(editingId, data);
        message.success('Workout updated successfully');
      } else {
        await fitnessService.createWorkout(data);
        message.success('Workout added successfully');
      }

      handleCloseModal();
      fetchWorkouts();
    } catch (error) {
      message.error('Failed to save workout');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fitnessService.deleteWorkout(id);
      message.success('Workout deleted successfully');
      fetchWorkouts();
    } catch (error) {
      message.error('Failed to delete workout');
    }
  };

  const filteredWorkouts = workouts.filter((workout) => {
    const matchSearch = !searchText || workout.type.toLowerCase().includes(searchText.toLowerCase());
    const matchType = !filterType || workout.type === filterType;
    const matchDate =
      !dateRange[0] ||
      !dateRange[1] ||
      (dayjs(workout.date).isAfter(dateRange[0]) && dayjs(workout.date).isBefore(dateRange[1]));

    return matchSearch && matchType && matchDate;
  });

  const columns: ColumnsType<Workout> = [
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD'),
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
    },
    {
      title: 'Exercise Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: WorkoutType) => {
        const colorMap: Record<WorkoutType, string> = {
          Cardio: 'blue',
          Strength: 'red',
          Yoga: 'green',
          HIIT: 'orange',
          Other: 'default',
        };
        return <Tag color={colorMap[type]}>{type}</Tag>;
      },
    },
    {
      title: 'Duration (min)',
      dataIndex: 'duration',
      key: 'duration',
      sorter: (a, b) => a.duration - b.duration,
    },
    {
      title: 'Calories Burned',
      dataIndex: 'caloriesBurned',
      key: 'caloriesBurned',
      render: (cal: number) => `${cal} kcal`,
      sorter: (a, b) => a.caloriesBurned - b.caloriesBurned,
    },
    {
      title: 'Notes',
      dataIndex: 'notes',
      key: 'notes',
      ellipsis: true,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: WorkoutStatus) => (
        <Tag color={status === 'Completed' ? 'green' : 'red'}>{status}</Tag>
      ),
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
            title="Delete Workout"
            description="Are you sure you want to delete this workout?"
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
    <div className={styles.workoutDiaryContainer}>
      <Card>
        <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
          <Col xs={24} sm={12} lg={6}>
            <Input
              placeholder="Search exercise type..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Select
              placeholder="Filter by type"
              allowClear
              value={filterType}
              onChange={setFilterType}
              options={[
                { label: 'Cardio', value: 'Cardio' as WorkoutType },
                { label: 'Strength', value: 'Strength' as WorkoutType },
                { label: 'Yoga', value: 'Yoga' as WorkoutType },
                { label: 'HIIT', value: 'HIIT' as WorkoutType },
                { label: 'Other', value: 'Other' as WorkoutType },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <DatePicker.RangePicker
              value={dateRange}
              onChange={(dates) => setDateRange(dates as any)}
              style={{ width: '100%' }}
            />
          </Col>
          <Col xs={24} sm={12} lg={6} style={{ textAlign: 'right' }}>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
              Add Workout
            </Button>
          </Col>
        </Row>
        <Table
          columns={columns}
          dataSource={filteredWorkouts}
          loading={loading}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>
      <Modal
        title={editingId ? 'Edit Workout' : 'Add Workout'}
        open={visible}
        onCancel={handleCloseModal}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ status: 'Completed' as WorkoutStatus }}
        >
          <Form.Item
            name="date"
            label="Date"
            rules={[{ required: true, message: 'Please select date' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="type"
            label="Exercise Type"
            rules={[{ required: true, message: 'Please select exercise type' }]}
          >
            <Select
              options={[
                { label: 'Cardio', value: 'Cardio' },
                { label: 'Strength', value: 'Strength' },
                { label: 'Yoga', value: 'Yoga' },
                { label: 'HIIT', value: 'HIIT' },
                { label: 'Other', value: 'Other' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Duration (minutes)"
            rules={[{ required: true, message: 'Please enter duration' }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="caloriesBurned"
            label="Calories Burned"
            rules={[{ required: true, message: 'Please enter calories' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="notes" label="Notes">
            <Input.TextArea rows={3} placeholder="Add notes about your workout..." />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select
              options={[
                { label: 'Completed', value: 'Completed' },
                { label: 'Missed', value: 'Missed' },
              ]}
            />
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

export default WorkoutDiary;
