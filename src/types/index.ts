export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

export interface OrderItem {
  productId: number;
  productName: string;
  price: number;
  quantity: number;
}

export type OrderStatus =
  | 'Chờ xử lý'
  | 'Đang giao'
  | 'Hoàn thành'
  | 'Đã hủy';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  products: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
}

// question bank domain types
export interface KnowledgeBlock {
  id: number;
  name: string;
}

export interface Subject {
  id: number;
  code: string;
  name: string;
  credits: number;
}

export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó' | 'Rất khó';

export interface Question {
  id: number;
  subjectId: number;
  content: string;
  difficulty: Difficulty;
  knowledgeBlockId: number;
}

// structure for building an exam: requirements per difficulty and knowledge block
export interface ExamRequirement {
  difficulty: Difficulty;
  knowledgeBlockId: number;
  quantity: number;
}

export interface ExamStructure {
  id: number;
  name: string;
  subjectId: number;
  requirements: ExamRequirement[];
}

// a generated exam instance containing concrete questions
export interface Exam {
  id: number;
  structureId: number;
  questions: Question[];
  createdAt: string;
}

// Appointment Booking types
export interface WorkingSchedule {
  day: string; // e.g., 'Monday', 'Tuesday'
  startTime: string; // e.g., '09:00'
  endTime: string; // e.g., '17:00'
}

export interface Staff {
  id: number;
  name: string;
  maxCustomersPerDay: number;
  schedule: WorkingSchedule[];
}

export interface Service {
  id: number;
  name: string;
  price: number;
  duration: number; // in minutes
}

export type BookingStatus = 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';

export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  serviceId: number;
  staffId: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: BookingStatus;
  createdAt: string;
}

export interface Review {
  id: number;
  bookingId: string;
  rating: number; // 1-5
  comment: string;
  staffReply?: string;
}
