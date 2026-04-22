import React, { useEffect, useState } from 'react';
import { Row, Col, Button, Space, Tag, Avatar, Spin, Empty, Breadcrumb } from 'antd';
import { ArrowLeftOutlined, EyeOutlined } from '@ant-design/icons';
import { useParams, useHistory } from 'umi';
import dayjs from 'dayjs';
import { getPostById, getPostsList, incrementViewCount } from '@/services/blog';
import { MarkdownRenderer, RelatedPosts } from '@/components/Blog';
import type { Post, PostListItem } from '@/models/blog';
import styles from './Detail.less';

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<PostListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;

      setLoading(true);
      try {
        const postData = await getPostById(id);
        setPost(postData);

        await incrementViewCount(id);

        // Fetch related posts (same tags)
        if (postData.tags && postData.tags.length > 0) {
          const tagSlugs = postData.tags.map((t) => t.slug).join(',');
          const response = await getPostsList({ tag: tagSlugs });
          // Filter out current post from related posts
          const filtered = response.items.filter((p) => p.id !== id);
          setRelatedPosts(filtered);
        }

        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch post:', error);
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return <Spin size="large" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }} />;
  }

  if (!post) {
    return <Empty description="Post not found" />;
  }

  const publishDate = post.publishedAt ? dayjs(post.publishedAt) : dayjs(post.createdAt);

  return (
    <div className={styles.blogDetail}>
      <Row gutter={[24, 24]}>
        <Col xs={24} sm={24} md={24} lg={24}>
          <Breadcrumb>
            <Breadcrumb.Item>
              <a onClick={() => history.push('/blog')}>Blog</a>
            </Breadcrumb.Item>
            <Breadcrumb.Item>{post.title}</Breadcrumb.Item>
          </Breadcrumb>
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={24} md={2} lg={2}></Col>
        <Col xs={24} sm={24} md={20} lg={20}>
          <div className={styles.header}>
            <h1 className={styles.title}>{post.title}</h1>

            <Space className={styles.meta} size={16} wrap>
              <Space size="small">
                <Avatar size={32} icon="user" />
                <span>{post.author}</span>
              </Space>
              <span>{publishDate.format('DD MMMM YYYY')}</span>
              <span>
                <EyeOutlined /> {post.viewCount} views
              </span>
            </Space>

            {post.featuredImage && (
              <img src={post.featuredImage} alt={post.title} className={styles.featuredImage} />
            )}
          </div>

          <div className={styles.tags}>
            <Space size="small" wrap>
              {post.tags.map((tag) => (
                <Tag key={tag.id} color="blue">
                  {tag.name}
                </Tag>
              ))}
            </Space>
          </div>

          <div className={styles.content}>
            <MarkdownRenderer content={post.content} />
          </div>

          <div className={styles.actions}>
            <Button
              type="primary"
              icon={<ArrowLeftOutlined />}
              onClick={() => history.push('/blog')}
              size="large"
            >
              Back to Posts
            </Button>
          </div>

          <RelatedPosts posts={relatedPosts} />
        </Col>
        <Col xs={24} sm={24} md={2} lg={2}></Col>
      </Row>
    </div>
  );
};

export default BlogDetail;
