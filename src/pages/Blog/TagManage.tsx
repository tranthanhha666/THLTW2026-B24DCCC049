import React, { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Space,
  Popconfirm,
  Modal,
  Form,
  Input,
  message,
  Spin,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';
import { getTagsList, createTag, updateTag, deleteTag } from '@/services/blog';
import type { Tag, CreateTagPayload } from '@/models/blog';
import styles from './TagManage.less';

const BlogTagManage: React.FC = () => {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTag, setSelectedTag] = useState<Tag | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    setLoading(true);
    try {
      const response = await getTagsList();
      setTags(response.items);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch tags:', error);
      message.error('Failed to load tags');
      setLoading(false);
    }
  };

  const handleAddTag = () => {
    setSelectedTag(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEditTag = (tag: Tag) => {
    setSelectedTag(tag);
    form.setFieldsValue({
      name: tag.name,
      slug: tag.slug,
      description: tag.description,
    });
    setModalVisible(true);
  };

  const handleDeleteTag = async (tagId: string) => {
    try {
      await deleteTag(tagId);
      message.success('Tag deleted successfully');
      setTags(tags.filter((t) => t.id !== tagId));
    } catch (error) {
      console.error('Failed to delete tag:', error);
      message.error('Failed to delete tag');
    }
  };

  const handleSaveTag = async () => {
    try {
      const values = await form.validateFields();
      const payload: CreateTagPayload = {
        name: values.name,
        slug: values.slug,
        description: values.description,
      };

      if (selectedTag) {
        await updateTag({ id: selectedTag.id, ...payload });
        message.success('Tag updated successfully');
      } else {
        await createTag(payload);
        message.success('Tag created successfully');
      }

      setModalVisible(false);
      fetchTags();
    } catch (error) {
      console.error('Failed to save tag:', error);
      message.error('Failed to save tag');
    }
  };

  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      width: 200,
    },
    {
      title: 'Slug',
      dataIndex: 'slug',
      key: 'slug',
      width: 200,
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
    },
    {
      title: 'Post Count',
      dataIndex: 'postCount',
      key: 'postCount',
      width: 120,
      render: (count: number | undefined) => count || 0,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 130,
      render: (_, record: Tag) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditTag(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete Tag"
            description="Are you sure you want to delete this tag?"
            onConfirm={() => handleDeleteTag(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="text" size="small" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.tagManage}>
      <div className={styles.header}>
        <h1>Manage Tags</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddTag}
        >
          Add New Tag
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={tags}
          rowKey="id"
          pagination={false}
        />
      </Spin>

      <Modal
        title={selectedTag ? 'Edit Tag' : 'Create New Tag'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={handleSaveTag}
      >
        <Form form={form} layout="vertical" autoComplete="off">
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Name is required' }]}
          >
            <Input placeholder="Enter tag name" />
          </Form.Item>

          <Form.Item
            label="Slug"
            name="slug"
            rules={[{ required: true, message: 'Slug is required' }]}
          >
            <Input placeholder="Enter URL slug (e.g., web-development)" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
          >
            <Input.TextArea rows={3} placeholder="Enter tag description" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default BlogTagManage;
