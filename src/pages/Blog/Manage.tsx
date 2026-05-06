import React, { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Space,
  Input,
  Select,
  Row,
  Col,
  Popconfirm,
  Modal,
  Form,
  message,
  Tag as AntTag,
  Spin,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { getPostsList, createPost, updatePost, deletePost, getTagsList } from '@/services/blog';
import type { Post, PostListItem, Tag, CreatePostPayload } from '@/models/blog';
import PostFormModal from './PostFormModal';
import styles from './Manage.less';

const BlogManage: React.FC = () => {
  const [posts, setPosts] = useState<PostListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [tags, setTags] = useState<Tag[]>([]);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10, total: 0 });
  const [filters, setFilters] = useState({ search: '', status: '' });
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await getPostsList({
          page: pagination.page,
          pageSize: pagination.pageSize,
          search: filters.search,
          status: filters.status || undefined,
        });
        setPosts(response.items);
        setPagination((prev) => ({
          ...prev,
          total: response.total,
          page: response.page,
          pageSize: response.pageSize,
        }));
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
        message.error('Failed to load posts');
        setLoading(false);
      }
    };

    fetchPosts();
  }, [pagination.page, filters]);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await getTagsList();
        setTags(response.items);
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      }
    };

    fetchTags();
  }, []);

  const handleAddPost = () => {
    setSelectedPost(null);
    setModalVisible(true);
  };

  const handleEditPost = async (postId: string) => {
    try {
      // In a real app, you'd fetch the full post details
      // For now, we'll pass the item from the list
      const post = posts.find((p) => p.id === postId);
      if (post) {
        setSelectedPost(post as any);
        setModalVisible(true);
      }
    } catch (error) {
      console.error('Failed to load post:', error);
      message.error('Failed to load post');
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await deletePost(postId);
      message.success('Post deleted successfully');
      setPosts(posts.filter((p) => p.id !== postId));
    } catch (error) {
      console.error('Failed to delete post:', error);
      message.error('Failed to delete post');
    }
  };

  const handleSavePost = async (payload: CreatePostPayload) => {
    try {
      if (selectedPost) {
        await updatePost({ id: selectedPost.id, ...payload });
        message.success('Post updated successfully');
      } else {
        await createPost(payload);
        message.success('Post created successfully');
      }
      setModalVisible(false);
      setPosts([]);
      setPagination({ ...pagination, page: 1 });
    } catch (error) {
      console.error('Failed to save post:', error);
      message.error('Failed to save post');
    }
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
      width: 200,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const color = status === 'published' ? 'green' : 'orange';
        const label = status === 'published' ? 'Published' : 'Draft';
        return <AntTag color={color}>{label}</AntTag>;
      },
      width: 100,
    },
    {
      title: 'Tags',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: Tag[]) => (
        <Space size="small" wrap>
          {tags.map((tag) => (
            <AntTag key={tag.id}>{tag.name}</AntTag>
          ))}
        </Space>
      ),
      width: 200,
    },
    {
      title: 'Views',
      dataIndex: 'viewCount',
      key: 'viewCount',
      width: 80,
    },
    {
      title: 'Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
      width: 130,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record: PostListItem) => (
        <Space size="small">
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditPost(record.id)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete Post"
            description="Are you sure you want to delete this post?"
            onConfirm={() => handleDeletePost(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="text" size="small" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
      width: 130,
    },
  ];

  return (
    <div className={styles.blogManage}>
      <Row gutter={[16, 16]} className={styles.header}>
        <Col xs={24} sm={24} md={24} lg={24}>
          <h1>Manage Posts</h1>
        </Col>
        <Col xs={24} sm={24} md={16} lg={16}>
          <Row gutter={16}>
            <Col flex="auto">
              <Input
                placeholder="Search by title..."
                prefix={<SearchOutlined />}
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </Col>
            <Col xs={12} sm={12} md={8} lg={6}>
              <Select
                placeholder="All Status"
                allowClear
                value={filters.status || undefined}
                onChange={(value) => setFilters({ ...filters, status: value || '' })}
                options={[
                  { label: 'All', value: '' },
                  { label: 'Draft', value: 'draft' },
                  { label: 'Published', value: 'published' },
                ]}
                style={{ width: '100%' }}
              />
            </Col>
          </Row>
        </Col>
        <Col xs={24} sm={24} md={8} lg={8}>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAddPost}
            block
          >
            Add New Post
          </Button>
        </Col>
      </Row>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={posts}
          rowKey="id"
          pagination={{
            current: pagination.page,
            pageSize: pagination.pageSize,
            total: pagination.total,
            onChange: (page) => setPagination({ ...pagination, page }),
          }}
          scroll={{ x: 1200 }}
        />
      </Spin>

      <PostFormModal
        visible={modalVisible}
        post={selectedPost}
        tags={tags}
        onClose={() => setModalVisible(false)}
        onSave={handleSavePost}
      />
    </div>
  );
};

export default BlogManage;
