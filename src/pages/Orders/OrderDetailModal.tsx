import { Modal, Descriptions, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Order, OrderItem } from '@/types';

interface Props {
  open: boolean;
  order: Order | null;
  onClose: () => void;
}

const OrderDetailModal: React.FC<Props> = ({ open, order, onClose }) => {
  if (!order) return null;

  const columns: ColumnsType<OrderItem> = [
    { title: 'Sản phẩm', dataIndex: 'productName' },
    { title: 'Giá', dataIndex: 'price' },
    { title: 'Số lượng', dataIndex: 'quantity' },
    {
      title: 'Thành tiền',
      render: (_, r) => r.price * r.quantity,
    },
  ];

  return (
    <Modal
      visible={open}
      title={`Chi tiết đơn hàng ${order.id}`}
      onCancel={onClose}
      footer={null}
      width={700}
    >
      <Descriptions bordered column={1} size="small">
        <Descriptions.Item label="Khách hàng">
          {order.customerName}
        </Descriptions.Item>
        <Descriptions.Item label="SĐT">
          {order.phone}
        </Descriptions.Item>
        <Descriptions.Item label="Địa chỉ">
          {order.address}
        </Descriptions.Item>
        <Descriptions.Item label="Trạng thái">
          {order.status}
        </Descriptions.Item>
        <Descriptions.Item label="Ngày tạo">
          {order.createdAt}
        </Descriptions.Item>
        <Descriptions.Item label="Tổng tiền">
          {order.totalAmount}
        </Descriptions.Item>
      </Descriptions>

      <Table
        style={{ marginTop: 16 }}
        rowKey="productId"
        columns={columns}
        dataSource={order.products}
        pagination={false}
      />
    </Modal>
  );
};

export default OrderDetailModal;
