import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Input, Select, Space, Tag, Tooltip, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import TaskForm from '@/components/TaskManager/TaskForm';
import taskManagerService from '@/services/taskmanager';
import { Task } from '@/models/taskmanager';
import moment from 'moment';
import styles from './index.less';

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [priorityFilter, setPriorityFilter] = useState<string>('');

  useEffect(() => {
    loadTasks();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'taskmanager_tasks') {
        loadTasks();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    filterAndSearchTasks();
  }, [searchText, statusFilter, priorityFilter, tasks]);

  const loadTasks = () => {
    const allTasks = taskManagerService.getAllTasks();
    setTasks(allTasks);
  };

  const filterAndSearchTasks = () => {
    let result = [...tasks];

    if (searchText) {
      result = result.filter(
        t =>
          t.title.toLowerCase().includes(searchText.toLowerCase()) ||
          t.description.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (statusFilter) {
      result = result.filter(t => t.status === statusFilter);
    }

    if (priorityFilter) {
      result = result.filter(t => t.priority === priorityFilter);
    }

    setFilteredTasks(result);
  };

  const handleDeleteTask = (taskId: string) => {
    taskManagerService.deleteTask(taskId);
    loadTasks();
    message.success('Task deleted');
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormVisible(true);
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsFormVisible(true);
  };

  const handleFormSuccess = () => {
    setIsFormVisible(false);
    setEditingTask(null);
    loadTasks();
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: 'red',
      medium: 'orange',
      low: 'green',
    };
    return colors[priority] || 'default';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      todo: 'default',
      inProgress: 'processing',
      done: 'success',
    };
    return colors[status] || 'default';
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      todo: 'To Do',
      inProgress: 'In Progress',
      done: 'Done',
    };
    return labels[status] || status;
  };

  const columns: any[] = [
    {
      title: 'Task Name',
      dataIndex: 'title',
      key: 'title',
      width: 200,
      render: (text: string) => <span style={{ fontWeight: 500 }}>{text}</span>,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      width: 250,
      render: (text: string) => <span style={{ color: 'rgba(0,0,0,0.65)' }}>{text}</span>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      filters: [
        { text: 'To Do', value: 'todo' },
        { text: 'In Progress', value: 'inProgress' },
        { text: 'Done', value: 'done' },
      ],
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{getStatusLabel(status)}</Tag>
      ),
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      width: 100,
      filters: [
        { text: 'High', value: 'high' },
        { text: 'Medium', value: 'medium' },
        { text: 'Low', value: 'low' },
      ],
      render: (priority: string) => (
        <Tag color={getPriorityColor(priority)}>
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Deadline',
      dataIndex: 'deadline',
      key: 'deadline',
      width: 150,
      sorter: (a: Task, b: Task) => {
        const dateA = a.deadline ? new Date(a.deadline).getTime() : Infinity;
        const dateB = b.deadline ? new Date(b.deadline).getTime() : Infinity;
        return dateA - dateB;
      },
      render: (deadline: string) => {
        if (!deadline) return '-';
        const date = moment(deadline);
        const isOverdue = date.isBefore(moment()) && tasks.find(t => t.deadline === deadline)?.status !== 'done';
        return (
          <Tooltip title={date.format('DD/MM/YYYY HH:mm')}>
            <span style={{ color: isOverdue ? '#ff4d4f' : 'inherit' }}>
              {date.format('DD/MM/YYYY')}
            </span>
          </Tooltip>
        );
      },
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      width: 150,
      render: (tags: string[]) => (
        <Space size={4}>
          {tags.map(tag => (
            <Tag key={tag} color="cyan" style={{ marginRight: 0 }}>
              {tag}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 130,
      sorter: (a: Task, b: Task) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      render: (createdAt: string) => moment(createdAt).format('DD/MM/YYYY'),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      fixed: 'right' as const,
      render: (_: any, task: Task) => (
        <Space size={8}>
          <Tooltip title="Edit">
            <EditOutlined
              onClick={() => handleEditTask(task)}
              style={{ cursor: 'pointer', color: '#1890ff' }}
            />
          </Tooltip>
          <Popconfirm
            title="Delete Task"
            description="Are you sure you want to delete this task?"
            onConfirm={() => handleDeleteTask(task.id)}
            okText="Yes"
            cancelText="No"
          >
            <Tooltip title="Delete">
              <DeleteOutlined style={{ cursor: 'pointer', color: '#ff4d4f' }} />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.taskList}>
      <div className={styles.header}>
        <h1>Task List</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateTask}>
          New Task
        </Button>
      </div>

      <div className={styles.filterBar}>
        <Input
          placeholder="Search by title or description"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 300 }}
          allowClear
        />

        <Select
          placeholder="Filter by status"
          style={{ width: 150 }}
          value={statusFilter}
          onChange={setStatusFilter}
          allowClear
        >
          <Select.Option value="todo">To Do</Select.Option>
          <Select.Option value="inProgress">In Progress</Select.Option>
          <Select.Option value="done">Done</Select.Option>
        </Select>

        <Select
          placeholder="Filter by priority"
          style={{ width: 150 }}
          value={priorityFilter}
          onChange={setPriorityFilter}
          allowClear
        >
          <Select.Option value="high">High</Select.Option>
          <Select.Option value="medium">Medium</Select.Option>
          <Select.Option value="low">Low</Select.Option>
        </Select>

        <span style={{ color: 'rgba(0,0,0,0.65)' }}>
          {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
        </span>
      </div>

      <Table
        columns={columns}
        dataSource={filteredTasks}
        rowKey="id"
        pagination={{ pageSize: 10, showSizeChanger: true }}
        loading={loading}
        scroll={{ x: 1200 }}
        className={styles.table}
      />

      <Modal
        title={editingTask ? 'Edit Task' : 'Create New Task'}
        open={isFormVisible}
        onCancel={() => {
          setIsFormVisible(false);
          setEditingTask(null);
        }}
        footer={null}
        width={700}
      >
        <TaskForm
          task={editingTask || undefined}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setIsFormVisible(false);
            setEditingTask(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default TaskList;
