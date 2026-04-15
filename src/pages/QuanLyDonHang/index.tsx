import React, { useEffect, useState } from 'react';
import { Button, Modal, Space, Card, message, Statistic, Row, Col } from 'antd';
import { PlusOutlined, ShoppingCartOutlined, DollarOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { OrderTable, OrderForm, FilterBar } from './components';
import { mockOrders } from '@/utils/mockOrders';

const OrderManagementPage: React.FC = () => {
  const [allOrders, setAllOrders] = useState<OrderManagement.Order[]>([]);
  const [displayedOrders, setDisplayedOrders] = useState<OrderManagement.Order[]>([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [orderToEdit, setOrderToEdit] = useState<OrderManagement.Order | undefined>();
  const [isEditMode, setIsEditMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormsSubmitting, setIsFormsSubmitting] = useState(false);

  const [paginationState, setPaginationState] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const [filterState, setFilterState] = useState({
    search: '',
    status: '' as OrderManagement.OrderStatus | '',
    dateFrom: '',
    dateTo: '',
    sortField: 'orderDate_desc',
    sortOrder: undefined as 'asc' | 'desc' | undefined,
  });

  useEffect(() => {
    loadOrdersFromMock();
  }, []);

  useEffect(() => {
    applyAllFilters();
  }, [filterState, allOrders]);

  const loadOrdersFromMock = () => {
    setIsLoading(true);
    try {
      setTimeout(() => {
        setAllOrders(mockOrders);
        setIsLoading(false);
      }, 300);
    } catch (error) {
      message.error('Failed to load orders');
      setIsLoading(false);
    }
  };

  const applyAllFilters = () => {
    let filteredResult = [...allOrders];

    if (filterState.search) {
      const searchQuery = filterState.search.toLowerCase();
      filteredResult = filteredResult.filter(
        (order) =>
          order.code.toLowerCase().includes(searchQuery) ||
          order.customer.name.toLowerCase().includes(searchQuery)
      );
    }

    if (filterState.status) {
      filteredResult = filteredResult.filter((order) => order.status === filterState.status);
    }

    if (filterState.dateFrom) {
      filteredResult = filteredResult.filter((order) => order.orderDate >= filterState.dateFrom);
    }

    if (filterState.dateTo) {
      filteredResult = filteredResult.filter((order) => order.orderDate <= filterState.dateTo);
    }

    if (filterState.sortField) {
      const [sortBy, sortDir] = filterState.sortField.split('_') as [keyof OrderManagement.Order, 'asc' | 'desc'];
      filteredResult.sort((a, b) => {
        let aVal = a[sortBy];
        let bVal = b[sortBy];

        if (typeof aVal === 'string') {
          return sortDir === 'asc' ? aVal.localeCompare(bVal as string) : (bVal as string).localeCompare(aVal);
        } else if (typeof aVal === 'number') {
          return sortDir === 'asc' ? (aVal as number) - (bVal as number) : (bVal as number) - (aVal as number);
        }
        return 0;
      });
    }

    const totalCount = filteredResult.length;
    const startIdx = (paginationState.current - 1) * paginationState.pageSize;
    const endIdx = startIdx + paginationState.pageSize;
    const paginatedData = filteredResult.slice(startIdx, endIdx);

    setPaginationState({
      ...paginationState,
      total: totalCount,
    });

    setDisplayedOrders(paginatedData);
  };

  const onCreateNewOrder = () => {
    setIsEditMode(false);
    setOrderToEdit(undefined);
    setIsFormVisible(true);
  };

  const onEditOrder = (order: OrderManagement.Order) => {
    setIsEditMode(true);
    setOrderToEdit(order);
    setIsFormVisible(true);
  };

  const onCancelOrder = (order: OrderManagement.Order) => {
    if (order.status !== 'PENDING') {
      message.error('Chỉ có thể hủy những đơn hàng chờ xác nhận');
      return;
    }

    Modal.confirm({
      title: 'Xác Nhận Hủy Đơn Hàng',
      content: `Bạn có chắc chắn muốn hủy đơn hàng ${order.code}?`,
      okText: 'Có',
      cancelText: 'Không',
      okButtonProps: { danger: true },
      onOk() {
        processCancelOrder(order);
      },
    });
  };

  const processCancelOrder = (order: OrderManagement.Order) => {
    try {
      setAllOrders((prevOrders) =>
        prevOrders.map((item) =>
          item._id === order._id
            ? { ...item, status: 'CANCELLED' as OrderManagement.OrderStatus }
            : item
        )
      );
      message.success('Đơn hàng đã bị hủy');
    } catch (error) {
      message.error('Lỗi khi hủy đơn hàng');
    }
  };

  const onFormSubmit = async (data: Partial<OrderManagement.Order>) => {
    setIsFormsSubmitting(true);

    try {
      if (isEditMode && orderToEdit?._id) {
        setAllOrders((beforeOrders) =>
          beforeOrders.map((item) => (item._id === orderToEdit._id ? { ...item, ...data } : item))
        );
      } else {
        const createdOrder: OrderManagement.Order = {
          _id: `order_${Date.now()}`,
          code: data.code!,
          customer: data.customer!,
          items: data.items || [],
          orderDate: data.orderDate!,
          totalAmount: data.totalAmount || 0,
          status: data.status || 'PENDING',
          notes: data.notes,
          createdAt: new Date().toISOString(),
        };
        setAllOrders((beforeOrders) => [...beforeOrders, createdOrder]);
      }

      message.success(isEditMode ? 'Cập nhật đơn hàng thành công' : 'Tạo đơn hàng thành công');
      setIsFormVisible(false);
    } catch (error: any) {
      message.error(error.message || 'Đã xảy ra lỗi');
    } finally {
      setIsFormsSubmitting(false);
    }
  };

  const onFilterStateChange = (updatedFilters: any) => {
    setFilterState(updatedFilters);
    setPaginationState({
      ...paginationState,
      current: 1,
    });
  };

  const onClearAllFilters = () => {
    setFilterState({
      search: '',
      status: '',
      dateFrom: '',
      dateTo: '',
      sortField: 'orderDate_desc',
      sortOrder: undefined,
    });
    setPaginationState({
      current: 1,
      pageSize: 10,
      total: 0,
    });
  };

  const onPaginationPageChange = (page: number, pageSize: number) => {
    setPaginationState({
      current: page,
      pageSize,
      total: paginationState.total,
    });
  };

  const totalRevenue = allOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const completedOrdersCount = allOrders.filter((order) => order.status === 'COMPLETED').length;
  const pendingOrdersCount = allOrders.filter((order) => order.status === 'PENDING').length;

  return (
    <div style={{ padding: '24px', background: '#fafafa' }}>
      <Card style={{ marginBottom: 24, borderRadius: 8, boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
        <Row gutter={24} style={{ marginBottom: 24 }}>
          <Col xs={24} sm={12} md={6}>
            <Statistic
              title="Tổng Đơn Hàng"
              value={allOrders.length}
              prefix={<ShoppingCartOutlined style={{ color: '#1890ff' }} />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Statistic
              title="Tổng Doanh Thu"
              value={totalRevenue}
              formatter={(value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value as number)}
              valueStyle={{ color: '#52c41a' }}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Statistic
              title="Đơn Hoàn Thành"
              value={completedOrdersCount}
              prefix={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Statistic
              title="Đơn Chờ Xác Nhận"
              value={pendingOrdersCount}
              valueStyle={{ color: '#faad14' }}
            />
          </Col>
        </Row>

        <Space direction="vertical" style={{ width: '100%' }} size="large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600 }}>📊 Quản Lý Đơn Hàng</h1>
            <Button type="primary" icon={<PlusOutlined />} size="large" onClick={onCreateNewOrder}>
              Tạo Đơn Hàng
            </Button>
          </div>

          <FilterBar
            filters={filterState}
            onFilterChange={onFilterStateChange}
            onReset={onClearAllFilters}
          />

          <OrderTable
            orders={displayedOrders}
            isLoading={isLoading}
            pagination={paginationState}
            onEdit={onEditOrder}
            onDelete={onCancelOrder}
            onPaginationChange={onPaginationPageChange}
          />
        </Space>
      </Card>

      <Modal
        title={isEditMode ? '✏️ Chỉnh Sửa Đơn Hàng' : '📝 Tạo Đơn Hàng Mới'}
        visible={isFormVisible}
        onCancel={() => setIsFormVisible(false)}
        footer={null}
        width={1100}
        destroyOnClose
        style={{ borderRadius: 8 }}
      >
        <OrderForm
          isEditMode={isEditMode}
          orderToEdit={orderToEdit}
          onSubmit={onFormSubmit}
          onClose={() => setIsFormVisible(false)}
          isSubmitting={isFormsSubmitting}
        />
      </Modal>
    </div>
  );
};

export default OrderManagementPage;
