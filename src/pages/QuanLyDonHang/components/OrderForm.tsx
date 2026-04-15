import React, { useEffect, useState } from 'react';
import {
  Form,
  Input,
  Button,
  Select,
  Table,
  InputNumber,
  Row,
  Col,
  Card,
  Divider,
  message,
  DatePicker,
  Alert,
} from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { mockCustomers, mockProducts } from '@/utils/mockOrders';

interface OrderFormProps {
  isEditMode: boolean;
  orderToEdit?: OrderManagement.Order;
  onSubmit: (data: Partial<OrderManagement.Order>) => Promise<void>;
  onClose: () => void;
  isSubmitting?: boolean;
}

const OrderForm: React.FC<OrderFormProps> = ({
  isEditMode,
  orderToEdit,
  onSubmit,
  onClose,
  isSubmitting = false,
}) => {
  const [form] = Form.useForm();
  const [cartItems, setCartItems] = useState<OrderManagement.OrderLineItem[]>([]);
  const [calculatedTotal, setCalculatedTotal] = useState(0);

  useEffect(() => {
    if (isEditMode && orderToEdit) {
      form.setFieldsValue({
        orderCode: orderToEdit.code,
        customerId: orderToEdit.customer._id,
        orderDate: dayjs(orderToEdit.orderDate),
        status: orderToEdit.status,
        notes: orderToEdit.notes,
      });
      setCartItems(orderToEdit.items || []);
      computeTotal(orderToEdit.items || []);
    } else {
      form.resetFields();
      setCartItems([]);
      setCalculatedTotal(0);
    }
  }, [isEditMode, orderToEdit, form]);

  const computeTotal = (lineItems: OrderManagement.OrderLineItem[]) => {
    const sum = lineItems.reduce((acc, item) => acc + (item.lineTotal || 0), 0);
    setCalculatedTotal(sum);
  };

  const onAddProductToCart = () => {
    const selectedProductId = form.getFieldValue('productId');
    const requestedQuantity = form.getFieldValue('quantity') || 1;

    if (!selectedProductId) {
      message.warning('Please select a product');
      return;
    }

    const foundProduct = mockProducts.find((prod: any) => prod._id === selectedProductId);
    if (!foundProduct) return;

    const isProductInCart = cartItems.find((item) => item.productId === selectedProductId);

    let updatedCart: OrderManagement.OrderLineItem[];
    if (isProductInCart) {
      updatedCart = cartItems.map((cartItem) =>
        cartItem.productId === selectedProductId
          ? {
              ...cartItem,
              quantity: cartItem.quantity + requestedQuantity,
              lineTotal: (cartItem.quantity + requestedQuantity) * cartItem.price,
            }
          : cartItem
      );
    } else {
      updatedCart = [
        ...cartItems,
        {
          productId: foundProduct._id,
          productName: foundProduct.name,
          price: foundProduct.price,
          quantity: requestedQuantity,
          lineTotal: foundProduct.price * requestedQuantity,
        },
      ];
    }

    setCartItems(updatedCart);
    computeTotal(updatedCart);
    form.setFieldsValue({ productId: undefined, quantity: 1 });
    message.success('Thêm sản phẩm thành công');
  };

  const onRemoveFromCart = (productId: string) => {
    const filtered = cartItems.filter((item) => item.productId !== productId);
    setCartItems(filtered);
    computeTotal(filtered);
  };

  const onUpdateQuantity = (productId: string, newQuantity: number) => {
    const updated = cartItems.map((item) =>
      item.productId === productId
        ? {
            ...item,
            quantity: newQuantity,
            lineTotal: newQuantity * item.price,
          }
        : item
    );
    setCartItems(updated);
    computeTotal(updated);
  };

  const onFormSubmit = async (values: any) => {
    if (!values.orderCode) {
      message.error('Mã đơn hàng là bắt buộc');
      return;
    }

    if (!values.customerId) {
      message.error('Khách hàng là bắt buộc');
      return;
    }

    if (cartItems.length === 0) {
      message.error('Vui lòng thêm ít nhất một sản phẩm');
      return;
    }

    const selectedCustomer = mockCustomers.find((c: any) => c._id === values.customerId);
    if (!selectedCustomer) {
      message.error('Khách hàng không hợp lệ');
      return;
    }

    const orderPayload: Partial<OrderManagement.Order> = {
      code: values.orderCode,
      customer: {
        _id: selectedCustomer._id,
        name: selectedCustomer.name,
      },
      items: cartItems,
      orderDate: values.orderDate?.format('YYYY-MM-DD') || new Date().toISOString().split('T')[0],
      totalAmount: calculatedTotal,
      status: values.status || 'PENDING',
      notes: values.notes,
      _id: orderToEdit?._id,
    };

    try {
      await onSubmit(orderPayload);
      message.success(isEditMode ? 'Cập nhật đơn hàng thành công' : 'Tạo đơn hàng thành công');
      onClose();
    } catch (error: any) {
      message.error(error.message || 'Đã xảy ra lỗi');
    }
  };

  const cartItemColumns: ColumnsType<OrderManagement.OrderLineItem> = [
    {
      title: 'Tên sản phẩm',
      dataIndex: 'productName',
      key: 'productName',
      width: '40%',
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      width: '20%',
      render: (price) =>
        new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price),
    },
    {
      title: 'SL',
      dataIndex: 'quantity',
      key: 'quantity',
      width: '15%',
      render: (qty, record) => (
        <InputNumber
          min={1}
          value={qty}
          onChange={(val) => onUpdateQuantity(record.productId, val || 1)}
          style={{ width: '100%' }}
        />
      ),
    },
    {
      title: 'Thành tiền',
      dataIndex: 'lineTotal',
      key: 'lineTotal',
      width: '20%',
      align: 'right',
      render: (total) =>
        new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total),
    },
    {
      title: 'Hành động',
      key: 'action',
      width: '10%',
      render: (_, record) => (
        <Button
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => onRemoveFromCart(record.productId)}
        />
      ),
    },
  ];

  return (
    <Form form={form} onFinish={onFormSubmit} layout="vertical">
      <Card title={isEditMode ? '✏️ Chỉnh sửa đơn hàng' : '📝 Tạo đơn hàng mới'} style={{ borderRadius: 8 }}>
        {isEditMode && (
          <Alert
            message="Đang chỉnh sửa đơn hàng"
            description="Bạn có thể thay đổi thông tin đơn hàng. Mã đơn không thể thay đổi."
            type="info"
            showIcon
            style={{ marginBottom: 20 }}
          />
        )}

        <Row gutter={20}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Mã đơn hàng"
              name="orderCode"
              rules={[{ required: true, message: 'Mã đơn hàng là bắt buộc' }]}
            >
              <Input placeholder="VD: ORD0001" disabled={isEditMode} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Ngày đặt hàng"
              name="orderDate"
              rules={[{ required: true, message: 'Ngày đặt hàng là bắt buộc' }]}
            >
              <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={20}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Khách hàng"
              name="customerId"
              rules={[{ required: true, message: 'Khách hàng là bắt buộc' }]}
            >
              <Select
                placeholder="Chọn khách hàng"
                options={mockCustomers.map((cust: any) => ({
                  label: `${cust.code} - ${cust.name}`,
                  value: cust._id,
                }))}
              />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Trạng thái"
              name="status"
              rules={[{ required: true, message: 'Trạng thái là bắt buộc' }]}
            >
              <Select
                placeholder="Chọn trạng thái"
                options={[
                  { label: 'Chờ xác nhận', value: 'PENDING' },
                  { label: 'Đang giao', value: 'SHIPPING' },
                  { label: 'Hoàn thành', value: 'COMPLETED' },
                  { label: 'Hủy', value: 'CANCELLED' },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Ghi chú" name="notes">
          <Input.TextArea rows={2} placeholder="Thêm ghi chú (tùy chọn)" />
        </Form.Item>

        <Divider orientation="left">Thêm sản phẩm</Divider>

        <Row gutter={16} style={{ marginBottom: 20 }}>
          <Col xs={24} sm={14}>
            <Form.Item label="Sản phẩm" name="productId">
              <Select
                placeholder="Chọn sản phẩm"
                allowClear
                options={mockProducts.map((prod: any) => ({
                  label: `${prod.code} - ${prod.name}`,
                  value: prod._id,
                }))}
              />
            </Form.Item>
          </Col>
          <Col xs={24} sm={10}>
            <Form.Item label="Số lượng" name="quantity">
              <InputNumber min={1} defaultValue={1} style={{ width: '100%' }} />
            </Form.Item>
          </Col>
        </Row>

        <Button
          type="dashed"
          onClick={onAddProductToCart}
          block
          icon={<PlusOutlined />}
          style={{ marginBottom: 20, height: 40 }}
        >
          Thêm sản phẩm
        </Button>

        <Divider orientation="left">Danh sách sản phẩm</Divider>

        {cartItems.length === 0 ? (
          <Alert message="Giỏ hàng trống" type="warning" showIcon style={{ marginBottom: 20 }} />
        ) : (
          <Table
            columns={cartItemColumns}
            dataSource={cartItems}
            rowKey="productId"
            pagination={false}
            style={{ marginBottom: 24 }}
            bordered
          />
        )}

        <Card
          style={{
            background: '#f0f5ff',
            borderRadius: 8,
            marginBottom: 20,
            textAlign: 'right',
          }}
        >
          <strong style={{ fontSize: 18, color: '#1890ff' }}>
            Tổng tiền: {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(calculatedTotal)}
          </strong>
        </Card>

        <Row justify="end" gutter={16}>
          <Col>
            <Button onClick={onClose} size="large">
              Hủy
            </Button>
          </Col>
          <Col>
            <Button type="primary" htmlType="submit" loading={isSubmitting} size="large">
              {isEditMode ? 'Cập nhật' : 'Tạo'}
            </Button>
          </Col>
        </Row>
      </Card>
    </Form>
  );
};

export default OrderForm;
