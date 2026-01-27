import { Modal, Form, Input, InputNumber, Select, Button } from 'antd';
import { useModel } from 'umi';
import { Product, Order } from '@/types';

interface Props {
  open: boolean;
  onCancel: () => void;
}

interface FormItem {
  productId: number;
  quantity: number;
}

interface FormValues {
  customerName: string;
  phone: string;
  address: string;
  items: FormItem[];
}

const OrderForm: React.FC<Props> = ({ open, onCancel }) => {
  const { products, orders, setOrders } = useModel('store');
  const [form] = Form.useForm<FormValues>();

  return (
    <Modal
      visible={open}
      title="Tạo đơn hàng"
      onCancel={onCancel}
      onOk={() =>
        form.validateFields().then(values => {
          const orderProducts = values.items.map(item => {
            const p = products.find(pr => pr.id === item.productId)!;
            return {
              productId: p.id,
              productName: p.name,
              price: p.price,
              quantity: item.quantity,
            };
          });

          const totalAmount = orderProducts.reduce(
            (s, i) => s + i.price * i.quantity,
            0
          );

          const newOrder: Order = {
            id: `DH${Date.now()}`,
            customerName: values.customerName,
            phone: values.phone,
            address: values.address,
            products: orderProducts,
            totalAmount,
            status: 'Chờ xử lý',
            createdAt: new Date().toISOString().slice(0, 10),
          };

          setOrders([...orders, newOrder]);
          onCancel();
        })
      }
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item name="customerName" label="Tên KH" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="phone"
          label="SĐT"
          rules={[
            { required: true },
            { pattern: /^0\d{9,10}$/, message: 'Sai định dạng' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.List name="items">
          {(fields, { add, remove }) => (
            <>
              <Button onClick={() => add()}>+ Thêm sản phẩm</Button>
              {fields.map(f => (
                <div key={f.key} style={{ display: 'flex', gap: 8 }}>
                  <Form.Item
                    {...f}
                    name={[f.name, 'productId']}
                    rules={[{ required: true }]}
                  >
                    <Select
                      style={{ width: 200 }}
                      options={products.map(p => ({
                        label: p.name,
                        value: p.id,
                      }))}
                    />
                  </Form.Item>

                  <Form.Item
                    {...f}
                    name={[f.name, 'quantity']}
                    rules={[{ required: true }]}
                  >
                    <InputNumber min={1} />
                  </Form.Item>

                  <Button danger onClick={() => remove(f.name)}>X</Button>
                </div>
              ))}
            </>
          )}
        </Form.List>
      </Form>
    </Modal>
  );
};

export default OrderForm;
