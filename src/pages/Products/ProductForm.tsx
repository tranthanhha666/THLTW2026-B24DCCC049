import { Modal, Form, Input, InputNumber } from 'antd';
import { Product } from '@/types';

interface Props {
  open: boolean;
  initialValues: Product;
  onCancel: () => void;
  onSubmit: (values: Omit<Product, 'id'>) => void;
}

const ProductForm: React.FC<Props> = ({
  open,
  initialValues,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm<Omit<Product, 'id'>>();

  return (
    <Modal
      visible={open}
      title="Sửa sản phẩm"
      onCancel={onCancel}
      onOk={() => form.validateFields().then(onSubmit)}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
      >
        <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="category" label="Danh mục" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="price" label="Giá" rules={[{ required: true }]}>
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="quantity" label="Số lượng" rules={[{ required: true }]}>
          <InputNumber min={0} style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ProductForm;
