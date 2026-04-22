import { Space, Tag, Card, Avatar, Button, Row, Col } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { Link } from 'umi';
import type { PostListItem } from '@/models/blog';
import styles from './PostCard.less';

interface PostCardProps {
  post: PostListItem;
  onTagClick?: (tag: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onTagClick }) => {
  const publishDate = post.publishedAt ? dayjs(post.publishedAt) : dayjs(post.createdAt);

  return (
    <Card
      hoverable
      className={styles.postCard}
      cover={
        <div className={styles.imageWrapper}>
          <img alt={post.title} src={post.featuredImage} />
        </div>
      }
    >
      <div className={styles.cardContent}>
        <Link to={`/blog/${post.id}`}>
          <h3 className={styles.title}>{post.title}</h3>
        </Link>

        <p className={styles.excerpt}>{post.excerpt}</p>

        <Row gutter={[8, 8]} className={styles.meta}>
          <Col span={24}>
            <Space size="small">
              <Avatar size={24} src={post.author} alt={post.author} />
              <span className={styles.author}>{post.author}</span>
              <span className={styles.date}>{publishDate.format('DD/MM/YYYY')}</span>
              <span className={styles.views}>
                <EyeOutlined /> {post.viewCount}
              </span>
            </Space>
          </Col>
          <Col span={24}>
            <Space size="small" wrap>
              {post.tags.map((tag) => (
                <Tag
                  key={tag.id}
                  onClick={() => onTagClick?.(tag.slug)}
                  style={{ cursor: 'pointer' }}
                >
                  {tag.name}
                </Tag>
              ))}
            </Space>
          </Col>
        </Row>

        <Row className={styles.actions}>
          <Link to={`/blog/${post.id}`}>
            <Button type="primary" block>
              Read More
            </Button>
          </Link>
        </Row>
      </div>
    </Card>
  );
};

export default PostCard;
