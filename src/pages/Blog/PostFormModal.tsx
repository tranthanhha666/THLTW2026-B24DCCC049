import React, { useState, useEffect } from 'react';
import {
  Modal,
  Form,
  Input,
  Select,
  Button,
  message,
  Row,
  Col,
  Spin,
  Tabs,
} from 'antd';
import type { Post, CreatePostPayload, Tag } from '@/models/blog';
import styles from './PostFormModal.less';

let MDEditor: any;
try {
  MDEditor = require('@uiw/react-md-editor').default;
} catch (e) {
  MDEditor = null;
}

interface PostFormModalProps {
  visible: boolean;
  post?: Post | null;
  tags: Tag[];
  onClose: () => void;
  onSave: (payload: CreatePostPayload) => void;
}

const PostFormModal: React.FC<PostFormModalProps> = ({
  visible,
  post,
  tags,
  onClose,
  onSave,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState('');

  useEffect(() => {
    if (post) {
      form.setFieldsValue({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        featuredImage: post.featuredImage,
        tags: post.tags.map((t) => t.id),
        status: post.status,
      });
      setContent(post.content);
    } else {
      form.resetFields();
      setContent('');
    }
  }, [post, visible, form]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const payload: CreatePostPayload = {
        title: values.title,
        slug: values.slug,
        excerpt: values.excerpt,
        featuredImage: values.featuredImage,
        tags: values.tags || [],
        status: values.status,
        content,
      };

      onSave(payload);
    } catch (error) {
      console.error('Form validation failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const tagOptions = tags.map((tag) => ({
    label: tag.name,
    value: tag.id,
  }));

  return (
    <Modal
      title={post ? 'Edit Post' : 'Create New Post'}
      open={visible}
      onCancel={onClose}
      width={900}
      footer={null}
    >
      <Spin spinning={loading}>
        <Form form={form} layout="vertical" autoComplete="off">
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: 'Title is required' }]}
          >
            <Input placeholder="Enter post title" />
          </Form.Item>

          <Form.Item
            label="Slug"
            name="slug"
            rules={[{ required: true, message: 'Slug is required' }]}
          >
            <Input placeholder="Enter URL slug (e.g., my-first-post)" />
          </Form.Item>

          <Form.Item
            label="Excerpt"
            name="excerpt"
            rules={[{ required: true, message: 'Excerpt is required' }]}
          >
            <Input.TextArea rows={3} placeholder="Enter post excerpt" />
          </Form.Item>

          <Form.Item
            label="Featured Image URL"
            name="featuredImage"
            rules={[{ required: true, message: 'Featured image is required' }]}
          >
            <Input placeholder="Enter image URL" type="url" />
          </Form.Item>

          <Form.Item label="Content (Markdown)" required>
            {MDEditor ? (
              <div className={styles.editorWrapper} data-color-mode="light">
                <MDEditor
                  value={content}
                  onChange={(val) => setContent(val || '')}
                  preview="edit"
                  height={300}
                  visibleDragbar={true}
                  textareaProps={{ required: true }}
                />
              </div>
            ) : (
              <Input.TextArea
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Enter post content in Markdown format"
                className={styles.plaintextEditor}
              />
            )}
            <p style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
              Markdown syntax is supported. Use # for headers, ** for bold, * for italic, etc.
            </p>
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Status"
                name="status"
                rules={[{ required: true, message: 'Status is required' }]}
              >
                <Select
                  options={[
                    { label: 'Draft', value: 'draft' },
                    { label: 'Published', value: 'published' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Tags" name="tags">
                <Select
                  mode="multiple"
                  placeholder="Select tags"
                  options={tagOptions}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16} justify="end">
            <Col>
              <Button onClick={onClose}>Cancel</Button>
            </Col>
            <Col>
              <Button type="primary" onClick={handleSubmit} loading={loading}>
                {post ? 'Update' : 'Create'}
              </Button>
            </Col>
          </Row>
        </Form>
      </Spin>
    </Modal>
  );
};

export default PostFormModal;
