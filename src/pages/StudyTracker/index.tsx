import { useState, useEffect } from 'react';
import { Tabs, Table, Button, Modal, Form, Input, InputNumber, DatePicker, Space, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import moment from 'moment';

const { Title } = Typography;

// models
export interface Subject {
  id: string;
  name: string;
}

export interface ScheduleEntry {
  id: string;
  subjectId: string;
  datetime: string; // ISO
  duration: number; // hours
  content: string;
  note?: string;
}

export interface MonthlyGoal {
  id: string;
  subjectId?: string; // if undefined means total
  month: string; // YYYY-MM
  targetHours: number;
}

// localStorage helpers
const STORAGE_KEYS = {
  subjects: 'study_subjects',
  schedules: 'study_schedules',
  goals: 'study_goals',
};

function load<T>(key: string): T[] {
  try {
    const data = localStorage.getItem(key);
    return data ? (JSON.parse(data) as T[]) : [];
  } catch {
    return [];
  }
}

function save<T>(key: string, items: T[]) {
  localStorage.setItem(key, JSON.stringify(items));
}

const StudyTracker: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [schedules, setSchedules] = useState<ScheduleEntry[]>([]);
  const [goals, setGoals] = useState<MonthlyGoal[]>([]);

  // modal state
  const [subjectModalOpen, setSubjectModalOpen] = useState(false);
  const [subjectEdit, setSubjectEdit] = useState<Subject | null>(null);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [scheduleEdit, setScheduleEdit] = useState<ScheduleEntry | null>(null);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [goalEdit, setGoalEdit] = useState<MonthlyGoal | null>(null);

  const [form] = Form.useForm();

  useEffect(() => {
    setSubjects(load<Subject>(STORAGE_KEYS.subjects));
    setSchedules(load<ScheduleEntry>(STORAGE_KEYS.schedules));
    setGoals(load<MonthlyGoal>(STORAGE_KEYS.goals));
  }, []);

  useEffect(() => {
    save(STORAGE_KEYS.subjects, subjects);
  }, [subjects]);
  useEffect(() => {
    save(STORAGE_KEYS.schedules, schedules);
  }, [schedules]);
  useEffect(() => {
    save(STORAGE_KEYS.goals, goals);
  }, [goals]);

  const addOrUpdateSubject = (values: Omit<Subject, 'id'>) => {
    if (subjectEdit) {
      setSubjects(prev =>
        prev.map(s => (s.id === subjectEdit.id ? { ...s, ...values } : s))
      );
    } else {
      setSubjects(prev => [...prev, { id: Date.now().toString(), ...values }]);
    }
    setSubjectModalOpen(false);
    setSubjectEdit(null);
    form.resetFields();
  };

  const removeSubject = (id: string) => {
    Modal.confirm({
      title: 'Xóa môn học',
      content: 'Bạn có chắc chắn muốn xóa môn học này? Tất cả lịch học liên quan cũng sẽ bị xóa.',
      onOk: () => {
        setSubjects(prev => prev.filter(s => s.id !== id));
        setSchedules(prev => prev.filter(sc => sc.subjectId !== id));
        setGoals(prev => prev.filter(g => g.subjectId !== id));
      },
    });
  };

  const subjectColumns: ColumnsType<Subject> = [
    { title: 'Tên môn', dataIndex: 'name', key: 'name' },
    {
      title: 'Hành động',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            onClick={() => {
              setSubjectEdit(record);
              setSubjectModalOpen(true);
              form.setFieldsValue(record);
            }}
          >
            Sửa
          </Button>
          <Button size="small" danger onClick={() => removeSubject(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const addOrUpdateSchedule = (values: any) => {
    const entry: ScheduleEntry = {
      id: scheduleEdit ? scheduleEdit.id : Date.now().toString(),
      subjectId: values.subjectId,
      datetime: values.datetime.toISOString(),
      duration: values.duration,
      content: values.content,
      note: values.note,
    };
    if (scheduleEdit) {
      setSchedules(prev => prev.map(s => (s.id === entry.id ? entry : s)));
    } else {
      setSchedules(prev => [...prev, entry]);
    }
    setScheduleModalOpen(false);
    setScheduleEdit(null);
    form.resetFields();
  };

  const removeSchedule = (id: string) => {
    Modal.confirm({
      title: 'Xóa lịch học',
      onOk: () => setSchedules(prev => prev.filter(s => s.id !== id)),
    });
  };

  const scheduleColumns: ColumnsType<ScheduleEntry> = [
    {
      title: 'Môn học',
      dataIndex: 'subjectId',
      render: id => subjects.find(s => s.id === id)?.name || '–',
    },
    {
      title: 'Thời gian',
      dataIndex: 'datetime',
      render: d => moment(d).format('YYYY-MM-DD HH:mm'),
    },
    { title: 'Thời lượng (h)', dataIndex: 'duration' },
    { title: 'Nội dung', dataIndex: 'content' },
    { title: 'Ghi chú', dataIndex: 'note' },
    {
      title: 'Hành động',
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            onClick={() => {
              setScheduleEdit(record);
              setScheduleModalOpen(true);
              form.setFieldsValue({
                ...record,
                datetime: moment(record.datetime),
              });
            }}
          >
            Sửa
          </Button>
          <Button
            size="small"
            danger
            onClick={() => removeSchedule(record.id)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  const addOrUpdateGoal = (values: any) => {
    const goal: MonthlyGoal = {
      id: goalEdit ? goalEdit.id : Date.now().toString(),
      subjectId: values.subjectId || undefined,
      month: values.month.format('YYYY-MM'),
      targetHours: values.targetHours,
    };
    if (goalEdit) {
      setGoals(prev => prev.map(g => (g.id === goal.id ? goal : g)));
    } else {
      setGoals(prev => [...prev, goal]);
    }
    setGoalModalOpen(false);
    setGoalEdit(null);
    form.resetFields();
  };

  const removeGoal = (id: string) => {
    Modal.confirm({
      title: 'Xóa mục tiêu',
      onOk: () => setGoals(prev => prev.filter(g => g.id !== id)),
    });
  };

  const getHoursForGoal = (goal: MonthlyGoal) => {
    const month = goal.month;
    let total = 0;
    schedules.forEach(s => {
      // compare YYYY-MM prefix
      if (s.datetime.startsWith(month)) {
        if (!goal.subjectId || s.subjectId === goal.subjectId) {
          total += s.duration;
        }
      }
    });
    return total;
  };

  const goalColumns: ColumnsType<MonthlyGoal> = [
    {
      title: 'Tháng',
      dataIndex: 'month',
    },
    {
      title: 'Môn học',
      dataIndex: 'subjectId',
      render: id => (id ? subjects.find(s => s.id === id)?.name : 'Tổng'),
    },
    { title: 'Giờ mục tiêu', dataIndex: 'targetHours' },
    {
      title: 'Đã học (h)',
      key: 'progress',
      render: (_, record) => getHoursForGoal(record),
    },
    {
      title: 'Trạng thái',
      key: 'status',
      render: (_, record) => {
        const done = getHoursForGoal(record);
        return done >= record.targetHours ? 'Hoàn thành' : 'Chưa đạt';
      },
    },
    {
      title: 'Hành động',
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            onClick={() => {
              setGoalEdit(record);
              setGoalModalOpen(true);
              form.setFieldsValue({
                ...record,
                month: moment(record.month, 'YYYY-MM'),
              });
            }}
          >
            Sửa
          </Button>
          <Button size="small" danger onClick={() => removeGoal(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Quản lý học tập</Title>
      <Tabs defaultActiveKey="subjects">
        <Tabs.TabPane key="subjects" tab="Danh mục môn học">
          <Button
            type="primary"
            onClick={() => {
              setSubjectModalOpen(true);
              form.resetFields();
            }}
          >
            Thêm môn học
          </Button>
          <Table
            style={{ marginTop: 16 }}
            dataSource={subjects}
            columns={subjectColumns}
            rowKey="id"
            pagination={false}
          />
        </Tabs.TabPane>
        <Tabs.TabPane key="schedules" tab="Lịch học">
          <Button
            type="primary"
            onClick={() => {
              setScheduleModalOpen(true);
              form.resetFields();
            }}
            disabled={subjects.length === 0}
          >
            Thêm lịch học
          </Button>
          <Table
            style={{ marginTop: 16 }}
            dataSource={schedules}
            columns={scheduleColumns}
            rowKey="id"
            pagination={false}
          />
        </Tabs.TabPane>
        <Tabs.TabPane key="goals" tab="Mục tiêu">
          <Button
            type="primary"
            onClick={() => {
              setGoalModalOpen(true);
              form.resetFields();
            }}
          >
            Thêm mục tiêu
          </Button>
          <Table
            style={{ marginTop: 16 }}
            dataSource={goals}
            columns={goalColumns}
            rowKey="id"
            pagination={false}
          />
        </Tabs.TabPane>
      </Tabs>

      <Modal
        visible={subjectModalOpen}
        title={subjectEdit ? 'Sửa môn học' : 'Thêm môn học'}
        onCancel={() => {
          setSubjectModalOpen(false);
          setSubjectEdit(null);
        }}
        onOk={() => {
          form.validateFields().then(addOrUpdateSubject);
        }}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="Tên môn"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        visible={scheduleModalOpen}
        title={scheduleEdit ? 'Sửa lịch học' : 'Thêm lịch học'}
        onCancel={() => {
          setScheduleModalOpen(false);
          setScheduleEdit(null);
        }}
        onOk={() => form.validateFields().then(addOrUpdateSchedule)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="subjectId"
            label="Môn học"
            rules={[{ required: true }]}
          >
            <select style={{ width: '100%', padding: 4 }}>
              <option value="">-- chọn --</option>
              {subjects.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </Form.Item>
          <Form.Item
            name="datetime"
            label="Ngày giờ"
            rules={[{ required: true }]}
          >
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="duration"
            label="Thời lượng (giờ)"
            rules={[{ required: true, type: 'number', min: 0 }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="content" label="Nội dung" rules={[{ required: true }]}> 
            <Input />
          </Form.Item>
          <Form.Item name="note" label="Ghi chú">
            <Input />
          </Form.Item>
        </Form>
      </Modal>

      <Modal
        visible={goalModalOpen}
        title={goalEdit ? 'Sửa mục tiêu' : 'Thêm mục tiêu'}
        onCancel={() => {
          setGoalModalOpen(false);
          setGoalEdit(null);
        }}
        onOk={() => form.validateFields().then(addOrUpdateGoal)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item name="subjectId" label="Môn học">
            <select style={{ width: '100%', padding: 4 }}>
              <option value="">-- tổng đặt mục tiêu --</option>
              {subjects.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </Form.Item>
          <Form.Item
            name="month"
            label="Tháng"
            rules={[{ required: true }]}
          >
            <DatePicker picker="month" style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item
            name="targetHours"
            label="Giờ mục tiêu"
            rules={[{ required: true, type: 'number', min: 0 }]}
          >
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default StudyTracker;