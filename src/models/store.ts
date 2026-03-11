import { useState, useEffect } from 'react';
import { getStorage, setStorage } from '@/utils/storage';
import {
  Product,
  Order,
  KnowledgeBlock,
  Subject,
  Question,
  ExamStructure,
  Exam,
} from '@/types';

const initProducts: Product[] = [
  { id: 1, name: 'Laptop Dell XPS 13', category: 'Laptop', price: 25_000_000, quantity: 15 },
  { id: 2, name: 'iPhone 15 Pro Max', category: 'Điện thoại', price: 30_000_000, quantity: 8 },
  { id: 3, name: 'Samsung Galaxy S24', category: 'Điện thoại', price: 22_000_000, quantity: 20 },
  { id: 4, name: 'iPad Air M2', category: 'Máy tính bảng', price: 18_000_000, quantity: 5 },
  { id: 5, name: 'MacBook Air M3', category: 'Laptop', price: 28_000_000, quantity: 12 },
  { id: 6, name: 'AirPods Pro 2', category: 'Phụ kiện', price: 6_000_000, quantity: 0 },
];

const initOrders: Order[] = [];

// question bank initial values
const initKnowledgeBlocks: KnowledgeBlock[] = [];
const initSubjects: Subject[] = [];
const initQuestions: Question[] = [];
const initExamStructures: ExamStructure[] = [];
const initExams: Exam[] = [];

export default function useStore() {
  const [products, setProducts] = useState<Product[]>(
    () => getStorage('products', initProducts)
  );

  const [orders, setOrders] = useState<Order[]>(
    () => getStorage('orders', initOrders)
  );

  // question bank state
  const [knowledgeBlocks, setKnowledgeBlocks] = useState<KnowledgeBlock[]>(
    () => getStorage('knowledgeBlocks', initKnowledgeBlocks)
  );
  const [subjects, setSubjects] = useState<Subject[]>(
    () => getStorage('subjects', initSubjects)
  );
  const [questions, setQuestions] = useState<Question[]>(
    () => getStorage('questions', initQuestions)
  );
  const [examStructures, setExamStructures] = useState<ExamStructure[]>(
    () => getStorage('examStructures', initExamStructures)
  );
  const [exams, setExams] = useState<Exam[]>(
    () => getStorage('exams', initExams)
  );

  useEffect(() => setStorage('products', products), [products]);
  useEffect(() => setStorage('orders', orders), [orders]);

  // question bank effects
  useEffect(() => setStorage('knowledgeBlocks', knowledgeBlocks), [knowledgeBlocks]);
  useEffect(() => setStorage('subjects', subjects), [subjects]);
  useEffect(() => setStorage('questions', questions), [questions]);
  useEffect(() => setStorage('examStructures', examStructures), [examStructures]);
  useEffect(() => setStorage('exams', exams), [exams]);

  return {
    products,
    setProducts,
    orders,
    setOrders,
    knowledgeBlocks,
    setKnowledgeBlocks,
    subjects,
    setSubjects,
    questions,
    setQuestions,
    examStructures,
    setExamStructures,
    exams,
    setExams,
  };
}
