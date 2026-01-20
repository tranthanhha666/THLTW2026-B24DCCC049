import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, message, Card, Row, Col } from 'antd';

const ProductManagement = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, quantity: 10 },
    { id: 2, name: 'iPhone 15 Pro Max', price: 30000000, quantity: 15 },
    { id: 3, name: 'Samsung Galaxy S24', price: 22000000, quantity: 20 },
    { id: 4, name: 'iPad Air M2', price: 18000000, quantity: 12 },
    { id: 5, name: 'MacBook Air M3', price: 28000000, quantity: 8 },
  ]);

  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    {
      title: 'STT',
      align: 'center',
      render: (_, __, index) => index + 1,
    },
    {
      title: 'Tên sản phẩm',
      dataIndex: 'name',
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      align: 'right',
      render: (price) => price.toLocaleString('vi-VN') + ' ₫',
    },
    {
      title: 'Số lượng',
      dataIndex: 'quantity',
      align: 'center',
    },
    {
      title: 'Thao tác',
      align: 'center',
      render: () => <Button danger disabled>Xóa</Button>,
    },
  ];

  const handleAddProduct = (values) => {
    setProducts([
      ...products,
      { id: Date.now(), ...values },
    ]);
    message.success('Thêm sản phẩm thành công');
    setOpen(false);
    form.resetFields();
  };

  return (
    <Row justify="center" style={{ marginTop: 40 }}>
      <Col span={18}>
        <Card>
          <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
            <Col>
              <h2 style={{ margin: 0 }}>Quản lý sản phẩm</h2>
            </Col>
            <Col>
              <Button type="primary" onClick={() => setOpen(true)}>
                Thêm sản phẩm
              </Button>
            </Col>
          </Row>

          <Table
            bordered
            columns={columns}
            dataSource={products}
            rowKey="id"
            pagination={false}
          />
        </Card>

        <Modal
          title="Thêm sản phẩm mới"
          open={open}
          width={420}
          onCancel={() => setOpen(false)}
          onOk={() => form.submit()}
          okText="Lưu"
          cancelText="Hủy"
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleAddProduct}
          >
            <Form.Item
              label="Tên sản phẩm"
              name="name"
              rules={[{ required: true, message: 'Vui lòng nhập tên sản phẩm' }]}
            >
              <Input placeholder="Nhập tên sản phẩm" />
            </Form.Item>

            <Form.Item
              label="Giá"
              name="price"
              rules={[
                { required: true, message: 'Vui lòng nhập giá' },
                { type: 'number', min: 1, message: 'Giá phải lớn hơn 0' },
              ]}
            >
              <InputNumber
                style={{ width: '100%' }}
                placeholder="Nhập giá"
              />
            </Form.Item>

            <Form.Item
              label="Số lượng"
              name="quantity"
              rules={[
                { required: true, message: 'Vui lòng nhập số lượng' },
                { type: 'number', min: 1, message: 'Số lượng phải là số nguyên dương' },
              ]}
            >
              <InputNumber
                style={{ width: '100%' }}
                placeholder="Nhập số lượng"
              />
            </Form.Item>
          </Form>
        </Modal>
      </Col>
    </Row>
  );
};

export default ProductManagement;
