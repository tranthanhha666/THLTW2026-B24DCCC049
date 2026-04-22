import { Input, Space, Select, Button } from 'antd';
import { SearchOutlined, ClearOutlined } from '@ant-design/icons';
import { useMemo } from 'react';
import { useCallback } from 'react';
import styles from './PostSearch.less';

interface PostSearchProps {
  tags: Array<{ id: string; name: string; slug: string }>;
  onSearch?: (keyword: string) => void;
  onTagChange?: (tag: string | null) => void;
  onStatusChange?: (status: string | null) => void;
  selectedTag?: string;
  selectedStatus?: string;
  searchValue?: string;
}

const PostSearch: React.FC<PostSearchProps> = ({
  tags,
  onSearch,
  onTagChange,
  onStatusChange,
  selectedTag,
  selectedStatus,
  searchValue = '',
}) => {
  const tagOptions = useMemo(
    () =>
      tags.map((tag) => ({
        label: tag.name,
        value: tag.slug,
      })),
    [tags],
  );

  const statusOptions = [
    { label: 'All', value: '' },
    { label: 'Draft', value: 'draft' },
    { label: 'Published', value: 'published' },
  ];

const handleClear = useCallback(() => {
    onSearch?.('');
    onTagChange?.(null);
    onStatusChange?.(null);
  }, [onSearch, onTagChange, onStatusChange]);

  return (
    <div className={styles.searchContainer}>
      <Space.Compact block>
        <Input
          placeholder="Search posts..."
          prefix={<SearchOutlined />}
          value={searchValue}
          onChange={(e) => onSearch?.(e.target.value)}
          allowClear
          size="large"
          style={{ flexGrow: 1 }}
        />
        <Select
          placeholder="Filter by tag"
          allowClear
          value={selectedTag || undefined}
          onChange={(value) => onTagChange?.(value || null)}
          optionLabelProp="label"
          style={{ width: 160 }}
          options={[{ label: 'All Tags', value: '' }, ...tagOptions]}
        />
        <Select
          placeholder="Filter by status"
          allowClear
          value={selectedStatus || undefined}
          onChange={(value) => onStatusChange?.(value || null)}
          style={{ width: 140 }}
          options={statusOptions}
        />
        <Button
          icon={<ClearOutlined />}
          onClick={handleClear}
          title="Clear filters"
        >
          Clear
        </Button>
      </Space.Compact>
    </div>
  );
};

export default PostSearch;
