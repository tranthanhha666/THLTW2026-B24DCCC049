import { Table, Tag, Button, Input, Select, Space } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useMemo, useState } from 'react';
import { Product } from '@/types';
import ProductForm from './ProductForm';

const ProductsPage: React.FC = () => {
  const { products, setProducts } = useModel('store');
  const [editing, setEditing] = useState<Product | null>(null);
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState<string | undefined>();

  const renderStatus = (qty: number) => {
    if (qty === 0) return <Tag color="red">Hết hàng</Tag>;
    if (qty <= 10) return <Tag color="orange">Sắp hết</Tag>;
    return <Tag color="green">Còn hàng</Tag>;
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter(p =>
        p.name.toLowerCase().includes(keyword.toLowerCase())
      )
      .filter(p => (category ? p.category === category : true));
  }, [products, keyword, category]);

  const columns: ColumnsType<Product> = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      filters: [...new Set(products.map(p => p.category))].map(c => ({
        text: c,
        value: c,
      })),
      onFilter: (value, record) => record.category === value,
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Tồn kho',
      dataIndex: 'quantity',
      sorter: (a, b) => a.quantity - b.quantity,
    },
    {
      title: 'Trạng thái',
      render: (_, r) => renderStatus(r.quantity),
    },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Button type="link" onClick={() => setEditing(r)}>
          Sửa
        </Button>
      ),
    },
  ];

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="Tìm theo tên sản phẩm"
          allowClear
          onChange={e => setKeyword(e.target.value)}
          style={{ width: 220 }}
        />

        <Select
          allowClear
          placeholder="Lọc danh mục"
          style={{ width: 180 }}
          onChange={v => setCategory(v)}
          options={[...new Set(products.map(p => p.category))].map(c => ({
            label: c,
            value: c,
          }))}
        />
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredProducts}
        pagination={{ pageSize: 5 }}
      />

      {editing && (
        <ProductForm
          open
          initialValues={editing}
          onCancel={() => setEditing(null)}
          onSubmit={(values) => {
            setProducts(
              products.map(p =>
                p.id === editing.id ? { ...p, ...values } : p
              )
            );
            setEditing(null);
          }}
        />
      )}
    </>
  );
};

export default ProductsPage;
