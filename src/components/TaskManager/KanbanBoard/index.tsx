import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { Button, Modal, Card, Tag, Empty, Popconfirm, Space, Tooltip } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import TaskForm from '@/components/TaskManager/TaskForm';
import taskManagerService from '@/services/taskmanager';
import { Task } from '@/models/taskmanager';
import moment from 'moment';
import styles from './index.less';

interface Column {
  id: Task['status'];
  title: string;
  tasks: Task[];
}

const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<Column[]>([
    { id: 'todo', title: 'To Do', tasks: [] },
    { id: 'inProgress', title: 'In Progress', tasks: [] },
    { id: 'done', title: 'Done', tasks: [] },
  ]);

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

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

  const loadTasks = () => {
    const allTasks = taskManagerService.getAllTasks();
    const newColumns = columns.map(col => ({
      ...col,
      tasks: allTasks.filter(t => t.status === col.id).sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    }));
    setColumns(newColumns);
  };

  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const taskId = draggableId;
    const newStatus = destination.droppableId as Task['status'];

    taskManagerService.updateTaskStatus(taskId, newStatus);
    loadTasks();
  };

  const handleDeleteTask = (taskId: string) => {
    taskManagerService.deleteTask(taskId);
    loadTasks();
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormVisible(true);
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsCreating(true);
    setIsFormVisible(true);
  };

  const handleFormSuccess = () => {
    setIsFormVisible(false);
    setEditingTask(null);
    setIsCreating(false);
    loadTasks();
  };

  const renderTaskCard = (task: Task, index: number) => {
    const isOverdue = task.deadline && task.status !== 'done' && new Date(task.deadline) < new Date();
    const priorityColor = {
      high: 'red',
      medium: 'orange',
      low: 'green',
    };

    return (
      <Draggable key={task.id} draggableId={task.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`${styles.taskCard} ${snapshot.isDragging ? styles.dragging : ''}`}
          >
            <Card
              size="small"
              className={`${styles.card} ${isOverdue ? styles.overdue : ''}`}
              bordered={false}
            >
              <div className={styles.cardHeader}>
                <h4 className={styles.cardTitle}>{task.title}</h4>
                <Space size={8}>
                  <Tooltip title="Edit">
                    <EditOutlined
                      className={styles.iconButton}
                      onClick={() => handleEditTask(task)}
                    />
                  </Tooltip>
                  <Tooltip title="Delete">
                    <Popconfirm
                      title="Delete Task"
                      description="Are you sure you want to delete this task?"
                      onConfirm={() => handleDeleteTask(task.id)}
                      okText="Yes"
                      cancelText="No"
                    >
                      <DeleteOutlined className={styles.iconButton} style={{ color: '#ff4d4f' }} />
                    </Popconfirm>
                  </Tooltip>
                </Space>
              </div>

              <p className={styles.description}>{task.description}</p>

              <div className={styles.metadata}>
                <Tag color={priorityColor[task.priority]}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </Tag>

                {task.deadline && (
                  <Tooltip title={`Deadline: ${moment(task.deadline).format('DD/MM/YYYY HH:mm')}`}>
                    <Tag color={isOverdue ? 'red' : 'blue'}>
                      {moment(task.deadline).format('DD/MM')}
                    </Tag>
                  </Tooltip>
                )}
              </div>

              {task.tags.length > 0 && (
                <div className={styles.tags}>
                  {task.tags.map(tag => (
                    <Tag key={tag} color="cyan" style={{ marginRight: 4, marginBottom: 4 }}>
                      {tag}
                    </Tag>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
      </Draggable>
    );
  };

  return (
    <div className={styles.kanban}>
      <div className={styles.header}>
        <h1>Kanban Board</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateTask}>
          New Task
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className={styles.boardContainer}>
          {columns.map(column => (
            <Droppable key={column.id} droppableId={column.id}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`${styles.column} ${snapshot.isDraggingOver ? styles.dragOver : ''}`}
                >
                  <div className={styles.columnHeader}>
                    <h3>{column.title}</h3>
                    <span className={styles.taskCount}>{column.tasks.length}</span>
                  </div>

                  <div className={styles.tasksContainer}>
                    {column.tasks.length === 0 ? (
                      <Empty description="No tasks" style={{ marginTop: 32 }} />
                    ) : (
                      column.tasks.map((task, index) => renderTaskCard(task, index))
                    )}
                  </div>

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      <Modal
        title={editingTask ? 'Edit Task' : 'Create New Task'}
        open={isFormVisible}
        onCancel={() => {
          setIsFormVisible(false);
          setEditingTask(null);
          setIsCreating(false);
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
            setIsCreating(false);
          }}
        />
      </Modal>
    </div>
  );
};

export default KanbanBoard;
