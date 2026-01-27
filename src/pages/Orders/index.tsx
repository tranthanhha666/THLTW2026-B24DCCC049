import {
  Table,
  Button,
  Select,
  Input,
  Space,
  Tag,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useModel } from 'umi';
import { useMemo, useState } from 'react';
import { Order, OrderStatus } from '@/types';
import OrderForm from './OrderForm';
import OrderDetailModal from './OrderDetailModal';

const OrdersPage: React.FC = () => {
  const { orders, setOrders, products, setProducts } = useModel('store');
  const [openForm, setOpenForm] = useState(false);
  const [viewOrder, setViewOrder] = useState<Order | null>(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | undefined>();

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    const target = orders.find(o => o.id === orderId);
    if (!target || target.status === newStatus) return;

    let updatedProducts = [...products];

    // TRỪ KHO
    if (newStatus === 'Hoàn thành' && target.status !== 'Hoàn thành') {
      target.products.forEach(item => {
        updatedProducts = updatedProducts.map(p =>
          p.id === item.productId
            ? { ...p, quantity: p.quantity - item.quantity }
            : p
        );
      });
    }

    // HOÀN KHO
    if (newStatus === 'Đã hủy' && target.status === 'Hoàn thành') {
      target.products.forEach(item => {
        updatedProducts = updatedProducts.map(p =>
          p.id === item.productId
            ? { ...p, quantity: p.quantity + item.quantity }
            : p
        );
      });
    }

    setProducts(updatedProducts);

    setOrders(
      orders.map(o =>
        o.id === orderId ? { ...o, status: newStatus } : o
      )
    );
  };

  const filteredOrders = useMemo(() => {
    return orders
      .filter(o =>
        o.customerName.toLowerCase().includes(searchText.toLowerCase()) ||
        o.id.toLowerCase().includes(searchText.toLowerCase())
      )
      .filter(o => (statusFilter ? o.status === statusFilter : true));
  }, [orders, searchText, statusFilter]);

  const columns: ColumnsType<Order> = [
    { title: 'Mã đơn', dataIndex: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName' },
    {
      title: 'Số SP',
      render: (_, r) =>
        r.products.reduce((s, i) => s + i.quantity, 0),
    },
    {
      title: 'Tổng tiền',
      dataIndex: 'totalAmount',
      sorter: (a, b) => a.totalAmount - b.totalAmount,
    },
    {
      title: 'Trạng thái',
      render: (_, r) => (
        <Select
          value={r.status}
          style={{ width: 140 }}
          options={[
            'Chờ xử lý',
            'Đang giao',
            'Hoàn thành',
            'Đã hủy',
          ].map(s => ({ label: s, value: s }))}
          onChange={(v) => handleStatusChange(r.id, v)}
        />
      ),
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      sorter: (a, b) =>
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime(),
    },
    {
      title: 'Thao tác',
      render: (_, r) => (
        <Button type="link" onClick={() => setViewOrder(r)}>
          Chi tiết
        </Button>
      ),
    },
  ];

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Button type="primary" onClick={() => setOpenForm(true)}>
          Tạo đơn hàng
        </Button>

        <Input.Search
          placeholder="Tên KH / Mã đơn"
          allowClear
          onChange={e => setSearchText(e.target.value)}
          style={{ width: 220 }}
        />

        <Select
          allowClear
          placeholder="Trạng thái"
          style={{ width: 160 }}
          onChange={v => setStatusFilter(v)}
          options={[
            'Chờ xử lý',
            'Đang giao',
            'Hoàn thành',
            'Đã hủy',
          ].map(s => ({ label: s, value: s }))}
        />
      </Space>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={filteredOrders}
        pagination={{ pageSize: 5 }}
      />

      {openForm && (
        <OrderForm open onCancel={() => setOpenForm(false)} />
      )}

      {viewOrder && (
        <OrderDetailModal
          open
          order={viewOrder}
          onClose={() => setViewOrder(null)}
        />
      )}
    </>
  );
};

export default OrdersPage;
