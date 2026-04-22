import { Row, Col, Empty } from 'antd';
import type { PostListItem } from '@/models/blog';
import PostCard from './PostCard';
import styles from './PostsGrid.less';

interface PostsGridProps {
  posts: PostListItem[];
  loading?: boolean;
  onTagClick?: (tag: string) => void;
}

const PostsGrid: React.FC<PostsGridProps> = ({ posts, loading = false, onTagClick }) => {
  if (!loading && posts.length === 0) {
    return <Empty description="No posts found" />;
  }

  return (
    <Row gutter={[24, 24]} className={styles.grid}>
      {posts.map((post) => (
        <Col key={post.id} xs={24} sm={24} md={8} lg={8}>
          <PostCard post={post} onTagClick={onTagClick} />
        </Col>
      ))}
    </Row>
  );
};

export default PostsGrid;
