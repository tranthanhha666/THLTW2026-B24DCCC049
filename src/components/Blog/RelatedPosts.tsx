import { Row, Col, Empty } from 'antd';
import type { PostListItem } from '@/models/blog';
import PostCard from './PostCard';
import styles from './RelatedPosts.less';

interface RelatedPostsProps {
  posts: PostListItem[];
  loading?: boolean;
  onPostClick?: (slug: string) => void;
}

const RelatedPosts: React.FC<RelatedPostsProps> = ({ posts, loading = false, onPostClick }) => {
  if (!loading && posts.length === 0) {
    return (
      <div className={styles.relatedContainer}>
        <h3>Related Posts</h3>
        <Empty description="No related posts" />
      </div>
    );
  }

  return (
    <div className={styles.relatedContainer}>
      <h3>Related Posts</h3>
      <Row gutter={[16, 16]}>
        {posts.slice(0, 3).map((post) => (
          <Col key={post.id} xs={24} sm={24} md={8}>
            <PostCard post={post} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default RelatedPosts;
