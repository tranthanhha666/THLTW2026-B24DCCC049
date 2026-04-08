declare module Travel {
  // Destination/Điểm đến
  interface IDestination {
    id: string;
    name: string;
    description: string;
    type: 'beach' | 'mountain' | 'city' | 'historical' | 'other'; // Loại hình
    image: string; // URL hình ảnh
    rating: number; // 1-5 sao
    reviewCount: number;
    viewingTime: number; // Thời gian tham quan (phút)
    priceFood: number; // Mức chi ăn uống
    priceAccommodation: number; // Mức chi lưu trú
    priceTransport: number; // Mức chi di chuyển
    address: string;
    latitude?: number;
    longitude?: number;
    createdAt?: string;
    updatedAt?: string;
  }

  // Itinerary/Lịch trình du lịch
  interface IItinerary {
    id: string;
    title: string;
    description?: string;
    userId: string;
    startDate: string; // YYYY-MM-DD
    endDate: string; // YYYY-MM-DD
    totalDays: number;
    totalBudget: number;
    days: IItineraryDay[];
    createdAt?: string;
    updatedAt?: string;
  }

  interface IItineraryDay {
    dayNumber: number;
    date: string; // YYYY-MM-DD
    destinations: IItineraryDestination[];
  }

  interface IItineraryDestination {
    id: string;
    destinationId: string;
    destinationName: string;
    order: number; // Sắp xếp trong ngày
    viewingTime: number; // Thời gian tham quan (phút)
    transportTime: number; // Thời gian di chuyển từ điểm trước (phút)
    estimatedCost: number; // Chi phí ước tính cho điểm này
  }

  // Budget/Ngân sách
  interface IBudget {
    id: string;
    itineraryId: string;
    category: 'food' | 'accommodation' | 'transport' | 'activity' | 'other'; // Hạng mục
    description: string;
    plannedAmount: number; // Ngân sách dự kiến
    actualAmount?: number; // Chi phí thực tế
    date?: string; // Ngày chi tiêu
    createdAt?: string;
    updatedAt?: string;
  }

  interface IBudgetSummary {
    itineraryId: string;
    totalPlanned: number;
    totalActual: number;
    byCategory: {
      [key in 'food' | 'accommodation' | 'transport' | 'activity' | 'other']: {
        planned: number;
        actual: number;
        percentage: number;
      };
    };
    remaining: number;
    isExceeded: boolean;
  }

  // Statistics/Thống kê
  interface IStatistics {
    totalItineraries: number;
    itinerariesByMonth: Array<{
      month: string;
      count: number;
    }>;
    popularDestinations: Array<{
      id: string;
      name: string;
      count: number;
    }>;
    revenue: number;
    expenseByCategory: {
      [key in 'food' | 'accommodation' | 'transport' | 'activity' | 'other']: number;
    };
  }
}
