import { useState, useEffect } from 'react';
import { getStorage, setStorage } from '@/utils/storage';
import { Product, Order } from '@/types';

const initProducts: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25_000_000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30_000_000, quantity: 8 },
  { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22_000_000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18_000_000, quantity: 5 },
  { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28_000_000, quantity: 12 },
  { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6_000_000, quantity: 0 },
];

const initOrders: Order[] = [];

export default function useStore() {
  const [products, setProducts] = useState<Product[]>(
    () => getStorage('products', initProducts)
  );

  const [orders, setOrders] = useState<Order[]>(
    () => getStorage('orders', initOrders)
  );

  useEffect(() => setStorage('products', products), [products]);
  useEffect(() => setStorage('orders', orders), [orders]);

  return {
    products,
    setProducts,
    orders,
    setOrders,
  };
}
