export const mockCustomers: Array<{
  _id: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}> = [
  {
    _id: 'cust_001',
    code: 'C0001',
    name: 'John Anderson',
    email: 'john.anderson@email.com',
    phone: '0123456789',
    address: '123 Main Street, District 1, Ho Chi Minh City',
  },
  {
    _id: 'cust_002',
    code: 'C0002',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '0987654321',
    address: '456 Oak Avenue, District 3, Ho Chi Minh City',
  },
  {
    _id: 'cust_003',
    code: 'C0003',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '0912345678',
    address: '789 Maple Drive, District 1, Ho Chi Minh City',
  },
  {
    _id: 'cust_004',
    code: 'C0004',
    name: 'Emily Williams',
    email: 'emily.williams@email.com',
    phone: '0934567890',
    address: '321 Elm Street, District 4, Ho Chi Minh City',
  },
  {
    _id: 'cust_005',
    code: 'C0005',
    name: 'David Martinez',
    email: 'david.martinez@email.com',
    phone: '0945678901',
    address: '654 Pine Road, District 5, Ho Chi Minh City',
  },
];

export const mockProducts: Array<{
  _id: string;
  code: string;
  name: string;
  price: number;
  description: string;
}> = [
  {
    _id: 'prod_001',
    code: 'P0001',
    name: 'Dell Inspiron 15 Laptop',
    price: 15000000,
    description: 'High-performance laptop with Intel Core i7',
  },
  {
    _id: 'prod_002',
    code: 'P0002',
    name: 'Logitech MX Master 3 Mouse',
    price: 2500000,
    description: 'Professional wireless mouse',
  },
  {
    _id: 'prod_003',
    code: 'P0003',
    name: 'Corsair K95 Mechanical Keyboard',
    price: 4500000,
    description: 'RGB Gaming mechanical keyboard',
  },
  {
    _id: 'prod_004',
    code: 'P0004',
    name: 'Dell UltraSharp 27" Monitor',
    price: 8000000,
    description: '4K display for graphic design',
  },
  {
    _id: 'prod_005',
    code: 'P0005',
    name: 'Sony WH-1000XM4 Headphones',
    price: 5000000,
    description: 'Active noise cancellation headphones',
  },
  {
    _id: 'prod_006',
    code: 'P0006',
    name: 'Logitech C922 Webcam',
    price: 1500000,
    description: 'Full HD webcam for streaming',
  },
];

export const mockOrders: Array<{
  _id: string;
  code: string;
  customer: { _id: string; name: string };
  items: Array<{
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    lineTotal: number;
  }>;
  orderDate: string;
  totalAmount: number;
  status: 'PENDING' | 'SHIPPING' | 'COMPLETED' | 'CANCELLED';
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}> = [
  {
    _id: 'order_001',
    code: 'ORD0001',
    customer: {
      _id: 'cust_001',
      name: 'John Anderson',
    },
    items: [
      {
        productId: 'prod_001',
        productName: 'Dell Inspiron 15 Laptop',
        price: 15000000,
        quantity: 1,
        lineTotal: 15000000,
      },
      {
        productId: 'prod_002',
        productName: 'Logitech MX Master 3 Mouse',
        price: 2500000,
        quantity: 1,
        lineTotal: 2500000,
      },
    ],
    orderDate: '2024-04-10',
    totalAmount: 17500000,
    status: 'PENDING',
    notes: 'Deliver tonight',
    createdAt: '2024-04-10T08:00:00Z',
  },
  {
    _id: 'order_002',
    code: 'ORD0002',
    customer: {
      _id: 'cust_002',
      name: 'Sarah Johnson',
    },
    items: [
      {
        productId: 'prod_003',
        productName: 'Corsair K95 Mechanical Keyboard',
        price: 4500000,
        quantity: 1,
        lineTotal: 4500000,
      },
    ],
    orderDate: '2024-04-08',
    totalAmount: 4500000,
    status: 'SHIPPING',
    createdAt: '2024-04-08T10:30:00Z',
  },
  {
    _id: 'order_003',
    code: 'ORD0003',
    customer: {
      _id: 'cust_003',
      name: 'Michael Chen',
    },
    items: [
      {
        productId: 'prod_004',
        productName: 'Dell UltraSharp 27" Monitor',
        price: 8000000,
        quantity: 1,
        lineTotal: 8000000,
      },
    ],
    orderDate: '2024-04-05',
    totalAmount: 8000000,
    status: 'COMPLETED',
    createdAt: '2024-04-05T14:00:00Z',
  },
  {
    _id: 'order_004',
    code: 'ORD0004',
    customer: {
      _id: 'cust_004',
      name: 'Emily Williams',
    },
    items: [
      {
        productId: 'prod_005',
        productName: 'Sony WH-1000XM4 Headphones',
        price: 5000000,
        quantity: 2,
        lineTotal: 10000000,
      },
    ],
    orderDate: '2024-04-03',
    totalAmount: 10000000,
    status: 'CANCELLED',
    notes: 'Customer requested cancellation',
    createdAt: '2024-04-03T09:00:00Z',
  },
];
