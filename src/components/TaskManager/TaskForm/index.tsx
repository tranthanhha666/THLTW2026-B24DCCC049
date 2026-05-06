import React, { useState, useEffect } from 'react';
import { Form, Input, Button, DatePicker, Select, Tag, Modal, message } from 'antd';
import type { FormInstance } from 'antd';
import moment from 'moment';
import { Task } from '@/models/taskmanager';
import taskManagerService from '@/services/taskmanager';
import styles from './index.less';

interface TaskFormProps {
  task?: Task;
  onSuccess?: (task: Task) => void;
  onCancel?: () => void;
  visible?: boolean;
}

const TaskForm: React.FC<TaskFormProps> = ({ task, onSuccess, onCancel, visible = true }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState<string[]>(task?.tags || []);
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    if (task) {
      form.setFieldsValue({
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        deadline: task.deadline ? moment(task.deadline) : null,
      });
      setTags(task.tags);
    } else {
      form.resetFields();
      setTags([]);
    }
  }, [task, form]);

  const handleSubmit = async (values: any) => {
    try {
      setLoading(true);

      const taskData = {
        title: values.title,
        description: values.description,
        priority: values.priority || 'medium',
        status: values.status || 'todo',
        deadline: values.deadline ? values.deadline.toISOString() : undefined,
        tags,
      };

      let result: Task;

      if (task) {
        result = taskManagerService.updateTask(task.id, taskData) || task;
        message.success('Task updated successfully');
      } else {
        result = taskManagerService.addTask(taskData as any);
        message.success('Task created successfully');
      }

      onSuccess?.(result);
      form.resetFields();
      setTags([]);
    } catch (error) {
      message.error('Failed to save task');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      const newTags = [...tags, tagInput.trim()];
      setTags(newTags);
      setTagInput('');
    }
  };

  const removeTag = (removedTag: string) => {
    setTags(tags.filter(t => t !== removedTag));
  };

  return (
    <div className={styles.formContainer}>
      <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>
      
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        className={styles.form}
      >
        <Form.Item
          name="title"
          label="Task Title"
          rules={[{ required: true, message: 'Please enter task title' }]}
        >
          <Input placeholder="Enter task title" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: 'Please enter task description' }]}
        >
          <Input.TextArea placeholder="Enter task description" rows={4} />
        </Form.Item>

        <Form.Item
          name="priority"
          label="Priority"
          initialValue="medium"
        >
          <Select>
            <Select.Option value="low">Low</Select.Option>
            <Select.Option value="medium">Medium</Select.Option>
            <Select.Option value="high">High</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="status"
          label="Status"
          initialValue="todo"
        >
          <Select>
            <Select.Option value="todo">To Do</Select.Option>
            <Select.Option value="inProgress">In Progress</Select.Option>
            <Select.Option value="done">Done</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="deadline"
          label="Deadline"
        >
          <DatePicker showTime style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item label="Tags">
          <div className={styles.tagSection}>
            <Input
              placeholder="Enter tag and press Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onPressEnter={addTag}
              style={{ marginBottom: 8 }}
            />
            <Button type="dashed" onClick={addTag} style={{ width: '100%', marginBottom: 8 }}>
              Add Tag
            </Button>
            <div className={styles.tags}>
              {tags.map((tag) => (
                <Tag
                  key={tag}
                  closable
                  onClose={() => removeTag(tag)}
                  color="blue"
                >
                  {tag}
                </Tag>
              ))}
            </div>
          </div>
        </Form.Item>

        <Form.Item>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button type="primary" htmlType="submit" loading={loading} style={{ flex: 1 }}>
              {task ? 'Update Task' : 'Create Task'}
            </Button>
            {onCancel && (
              <Button onClick={onCancel} style={{ flex: 1 }}>
                Cancel
              </Button>
            )}
          </div>
        </Form.Item>
      </Form>
    </div>
  );
};

export default TaskForm;
