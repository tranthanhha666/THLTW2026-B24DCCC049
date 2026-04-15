import React from 'react';
import { Table, Space, Button, Tag, Empty } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import type { ColumnsType } from 'antd/es/table';

interface OrderTableProps {
  orders: OrderManagement.Order[];
  isLoading: boolean;
  pagination: {
    current: number;
    pageSize: number;
    total: number;
  };
  onEdit: (order: OrderManagement.Order) => void;
  onDelete: (order: OrderManagement.Order) => void;
  onPaginationChange: (page: number, pageSize: number) => void;
}

const OrderTable: React.FC<OrderTableProps> = ({
  orders,
  isLoading,
  pagination,
  onEdit,
  onDelete,
  onPaginationChange,
}) => {
  const columns: ColumnsType<OrderManagement.Order> = [
    {
      title: 'Mã Đơn Hàng',
      dataIndex: 'code',
      key: 'code',
      width: 120,
      render: (text) => <strong style={{ color: '#1890ff' }}>{text}</strong>,
      sorter: (a, b) => a.code.localeCompare(b.code),
    },
    {
      title: 'Tên Khách Hàng',
      dataIndex: ['customer', 'name'],
      key: 'customerName',
      width: 160,
    },
    {
      title: 'Ngày Đặt Hàng',
      dataIndex: 'orderDate',
      key: 'orderDate',
      width: 130,
      render: (text) => dayjs(text).format('DD/MM/YYYY'),
      sorter: (a, b) => new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime(),
    },
    {
      title: 'Số Lượng SP',
      dataIndex: 'items',
      key: 'itemCount',
      width: 90,
      render: (items) => <span>{items?.length || 0} sản phẩm</span>,
    },
    {
      title: 'Tổng Tiền',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      width: 140,
      align: 'right',
      render: (amount) => (
        <span style={{ fontWeight: 600, color: '#52c41a' }}>
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount / 1000000)}
        </span>
      ),
      sorter: (a, b) => a.totalAmount - b.totalAmount,
    },
    {
      title: 'Trạng Thái',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: OrderManagement.OrderStatus) => {
        const statusMap: Record<OrderManagement.OrderStatus, string> = {
          PENDING: 'warning',
          SHIPPING: 'processing',
          COMPLETED: 'success',
          CANCELLED: 'error',
        };

        const statusLabel: Record<OrderManagement.OrderStatus, string> = {
          PENDING: 'Chờ xác nhận',
          SHIPPING: 'Đang giao',
          COMPLETED: 'Hoàn thành',
          CANCELLED: 'Hủy',
        };

        return <Tag color={statusMap[status]}>{statusLabel[status]}</Tag>;
      },
    },
    {
      title: 'Hành Động',
      key: 'actions',
      width: 110,
      fixed: 'right',
      render: (_, order) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(order)}
            title="Chỉnh sửa"
          />
          <Button
            danger
            size="small"
            icon={<DeleteOutlined />}
            onClick={() => onDelete(order)}
            title="Hủy đơn hàng"
            disabled={order.status !== 'PENDING'}
          />
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={orders}
      loading={isLoading}
      rowKey="_id"
      pagination={{
        current: pagination.current,
        pageSize: pagination.pageSize,
        total: pagination.total,
        onChange: onPaginationChange,
        showSizeChanger: true,
        pageSizeOptions: ['10', '20', '50'],
        showTotal: (total) => `Tổng ${total} đơn hàng`,
      }}
      scroll={{ x: 1300 }}
      locale={{ emptyText: <Empty description="Không tìm thấy đơn hàng" /> }}
    />
  );
};

export default OrderTable;
