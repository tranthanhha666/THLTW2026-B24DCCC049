declare module OrderManagement {
  export interface Product {
    _id?: string;
    code: string;
    name: string;
    price: number;
    description?: string;
  }

  export interface Customer {
    _id?: string;
    code: string;
    name: string;
    email?: string;
    phone?: string;
    address?: string;
  }

  export interface OrderLineItem {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    lineTotal: number;
  }

  export interface Order {
    _id?: string;
    code: string;
    customer: {
      _id: string;
      name: string;
    };
    items: OrderLineItem[];
    orderDate: string;
    totalAmount: number;
    status: OrderStatus;
    notes?: string;
    createdAt?: string;
    updatedAt?: string;
  }

  export type OrderStatus = 'PENDING' | 'SHIPPING' | 'COMPLETED' | 'CANCELLED';

  export const STATUS_LABEL: Record<OrderStatus, string> = {
    PENDING: 'Chờ xác nhận',
    SHIPPING: 'Đang giao',
    COMPLETED: 'Hoàn thành',
    CANCELLED: 'Hủy',
  };

  export const STATUS_COLOR: Record<OrderStatus, string> = {
    PENDING: 'warning',
    SHIPPING: 'processing',
    COMPLETED: 'success',
    CANCELLED: 'error',
  };
}
