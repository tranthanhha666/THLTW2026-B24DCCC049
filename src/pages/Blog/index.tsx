import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { Row, Col, Pagination, Spin, Button, Space } from 'antd';
import { useSearchParams } from 'umi';
import { PostSearch, PostsGrid } from '@/components/Blog';
import { getPostsList, getTagsList } from '@/services/blog';
import type { PostListItem, Tag } from '@/models/blog';
import styles from './Blog.less';

interface BlogHomeState {
  posts: PostListItem[];
  total: number;
  loading: boolean;
  tags: Tag[];
  currentPage: number;
  pageSize: number;
}

const BlogHome: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [state, setState] = useState<BlogHomeState>({
    posts: [],
    total: 0,
    loading: false,
    tags: [],
    currentPage: parseInt(searchParams.get('page') || '1', 10),
    pageSize: 9,
  });

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    tag: searchParams.get('tag') || null,
    status: searchParams.get('status') || null,
  });

  // Debounce search
  const [searchTimeout, setSearchTimeout] = React.useState<NodeJS.Timeout | null>(null);

  const handleSearch = useCallback((keyword: string) => {
    if (searchTimeout) clearTimeout(searchTimeout);
    const timeout = setTimeout(() => {
      setFilters((prev) => ({ ...prev, search: keyword }));
      setSearchParams({ ...Object.fromEntries(searchParams), search: keyword, page: '1' });
    }, 300);
    setSearchTimeout(timeout);
  }, [searchTimeout, searchParams, setSearchParams]);

  const handleTagChange = useCallback((tag: string | null) => {
    setFilters((prev) => ({ ...prev, tag }));
    setSearchParams({ ...Object.fromEntries(searchParams), tag: tag || '', page: '1' });
  }, [searchParams, setSearchParams]);

  const handleStatusChange = useCallback((status: string | null) => {
    setFilters((prev) => ({ ...prev, status }));
    setSearchParams({ ...Object.fromEntries(searchParams), status: status || '', page: '1' });
  }, [searchParams, setSearchParams]);

  const handlePageChange = useCallback((page: number) => {
    setState((prev) => ({ ...prev, currentPage: page }));
    setSearchParams({ ...Object.fromEntries(searchParams), page: String(page) });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const fetchPosts = async () => {
      setState((prev) => ({ ...prev, loading: true }));
      try {
        const response = await getPostsList({
          page: state.currentPage,
          pageSize: state.pageSize,
          search: filters.search,
          tag: filters.tag || undefined,
          status: filters.status || undefined,
        });
        setState((prev) => ({
          ...prev,
          posts: response.items,
          total: response.total,
          loading: false,
        }));
      } catch (error) {
        console.error('Failed to fetch posts:', error);
        setState((prev) => ({ ...prev, loading: false }));
      }
    };

    fetchPosts();
  }, [state.currentPage, state.pageSize, filters]);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await getTagsList();
        setState((prev) => ({ ...prev, tags: response.items }));
      } catch (error) {
        console.error('Failed to fetch tags:', error);
      }
    };

    fetchTags();
  }, []);

  return (
    <div className={styles.blogHome}>
      <Row className={styles.header}>
        <Col xs={24} sm={24} md={24} lg={24}>
          <h1>Blog Posts</h1>
          <p>Welcome to my blog. Here you can find articles about web development, programming, and tech.</p>
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col xs={24} sm={24} md={24} lg={24}>
          <PostSearch
            tags={state.tags}
            searchValue={filters.search}
            selectedTag={filters.tag || ''}
            selectedStatus={filters.status || ''}
            onSearch={handleSearch}
            onTagChange={handleTagChange}
            onStatusChange={handleStatusChange}
          />
        </Col>
      </Row>

      <Spin spinning={state.loading} size="large">
        <PostsGrid
          posts={state.posts}
          loading={state.loading}
          onTagClick={handleTagChange}
        />
      </Spin>

      <Row className={styles.pagination} justify="center">
        <Pagination
          current={state.currentPage}
          pageSize={state.pageSize}
          total={state.total}
          onChange={handlePageChange}
          showSizeChanger={false}
          showTotal={(total) => `Total ${total} posts`}
        />
      </Row>
    </div>
  );
};

export default BlogHome;
