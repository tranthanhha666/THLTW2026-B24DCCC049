# Travel Planning Application - Setup & Documentation

## Overview
A comprehensive travel planning application built with React, Ant Design, and TypeScript. This application allows users to explore destinations, create travel itineraries, manage budgets, and view travel statistics.

## Features

### 1. 🏠 Home - Explore Destinations
- Browse all available travel destinations
- Filter by destination type (beach, mountain, city, historical)
- Filter by rating
- View destination details including:
  - Images
  - Location with address
  - Rating and reviews
  - Estimated costs (food, accommodation, transport)
  - Viewing time
- Add destinations to favorite/wishlist
- Quick add to itinerary

### 2. 📅 Create Travel Itinerary
- Create custom travel plans with specific dates
- Drag-and-drop destinations to specific days
- Reorder destinations within each day
- Calculate transportation time between destinations
- Auto-calculate budget based on destinations
- Save and edit itineraries

### 3. 💰 Budget Management
- Set overall budget for trip
- Allocate budget by category:
  - Food & Dining
  - Accommodation
  - Transportation
  - Activities
  - Other expenses
- Track actual spending vs planned budget
- Visual alerts when budget is exceeded
- Category-wise expense breakdown
- Generate budget reports

### 4. 👨‍💼 Admin Management
- **Destination Management**: Add, edit, delete destinations
  - Upload destination images
  - Set estimated costs per category
  - Add ratings and reviews
  - Update location details
- **Statistics Dashboard**: View comprehensive analytics
  - Total itineraries created
  - Popular destinations
  - Revenue breakdown
  - Monthly trends
  - Expense analysis by category

## Project Structure

```
src/
├── services/Travel/
│   ├── typing.d.ts           # TypeScript type definitions
│   ├── destination.ts        # Destination API service
│   ├── itinerary.ts          # Itinerary API service
│   └── budget.ts             # Budget API service
├── models/travel/
│   ├── destination.ts        # Destination model hook
│   ├── itinerary.ts          # Itinerary model hook
│   └── budget.ts             # Budget model hook
└── pages/Travel/
    ├── Home/                 # Explore destinations page
    ├── Destination/          # Admin destination management
    │   ├── index.tsx         # List view
    │   └── Form.tsx          # Create/edit form
    ├── Itinerary/            # Create itinerary page
    ├── Budget/               # Budget management page
    └── Statistics/           # Admin statistics page
```

## API Endpoints

### Destination Service
```
GET    /api/travel/destination              # Get all destinations
GET    /api/travel/destination/:id          # Get specific destination
POST   /api/travel/destination              # Create new destination
PUT    /api/travel/destination/:id          # Update destination
DELETE /api/travel/destination/:id          # Delete destination
GET    /api/travel/destination/filter       # Filter destinations
GET    /api/travel/destination/popular      # Get popular destinations
POST   /api/travel/destination/upload       # Upload image
```

### Itinerary Service
```
GET    /api/travel/itinerary                # Get all itineraries
GET    /api/travel/itinerary/:id            # Get specific itinerary
POST   /api/travel/itinerary                # Create itinerary
PUT    /api/travel/itinerary/:id            # Update itinerary
DELETE /api/travel/itinerary/:id            # Delete itinerary
POST   /api/travel/itinerary/:id/days/:dayNumber/destinations
GET    /api/travel/itinerary/user           # Get user's itineraries
```

### Budget Service
```
GET    /api/travel/budget/itinerary/:id     # Get budget items for itinerary
POST   /api/travel/budget                   # Create budget item
PUT    /api/travel/budget/:id               # Update budget item
DELETE /api/travel/budget/:id               # Delete budget item
GET    /api/travel/budget/itinerary/:id/summary    # Get budget summary
GET    /api/travel/budget/statistics        # Get statistics
```

## Responsive Design

### Desktop (lg ≥ 1024px)
- Full-width layout with 4-6 columns for destination cards
- Side-by-side charts on statistics page
- All features visible

### Tablet (md 768px - 1023px)
- 3 columns for destination cards
- Stacked charts
- Optimized spacing

### Mobile (xs ≤ 479px, sm 480px - 767px)
- Single column layout for destination cards
- Full-width forms and tables
- Drawer-based filters
- Touch-friendly buttons

## Key Components

### DestinationCard
Located: `src/pages/Travel/Home/index.tsx`
- Displays destination information with image
- Action buttons for favorites and adding to itinerary
- Responsive image sizing

### DestinationForm
Located: `src/pages/Travel/Destination/Form.tsx`
- Modal form for creating/editing destinations
- Image upload support
- Cost allocation fields

### BudgetManager
Located: `src/pages/Travel/Budget/index.tsx`
- Budget tracking with visual indicators
- Category-wise breakdown
- Alerts for exceeded budgets

### Statistics Dashboard
Located: `src/pages/Travel/Statistics/index.tsx`
- Line chart for itineraries by month
- Pie chart for expenses by category
- Bar chart for popular destinations
- Summary statistics cards

## Installation & Setup

### Prerequisites
- Node.js 14+
- npm or yarn
- Backend API server

### Steps

1. **Install Dependencies**
```bash
npm install
# or
yarn install
```

2. **Configure API Endpoints**
Update the API base URL in `src/services/base/useInitService.ts` if needed.

3. **Run Development Server**
```bash
npm start
# or
yarn start
```

4. **Build for Production**
```bash
npm run build
# or
yarn build
```

## Type Definitions

All Travel feature types are defined in `src/services/Travel/typing.d.ts`:

```typescript
interface IDestination {
  id: string;
  name: string;
  description: string;
  type: 'beach' | 'mountain' | 'city' | 'historical' | 'other';
  image: string;
  rating: number;
  viewingTime: number;
  priceFood: number;
  priceAccommodation: number;
  priceTransport: number;
  address: string;
  latitude?: number;
  longitude?: number;
}

interface IItinerary {
  id: string;
  title: string;
  userId: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  totalBudget: number;
  days: IItineraryDay[];
}

interface IBudget {
  id: string;
  itineraryId: string;
  category: 'food' | 'accommodation' | 'transport' | 'activity' | 'other';
  description: string;
  plannedAmount: number;
  actualAmount?: number;
  date?: string;
}
```

## Usage Examples

### Creating a Destination
1. Go to Admin → Quản lý điểm đến (Destination Admin)
2. Click "Thêm mới" (Add New)
3. Fill in destination details
4. Upload an image
5. Set cost estimates
6. Click OK to save

### Creating an Itinerary
1. Go to "Tạo lịch trình" (Create Itinerary)
2. Fill in trip information and dates
3. Click "Tạo" to initialize days
4. For each day, click "Thêm" (Add) to add destinations
5. Reorder destinations using up/down arrows
6. Click "Lưu lịch trình" (Save Itinerary)

### Managing Budget
1. Go to "Quản lý ngân sách" (Budget Management)
2. Click "Thêm hạng mục" (Add Item)
3. Enter budget item details
4. Track spending in real-time
5. View alerts if budget is exceeded

### Viewing Statistics
1. Go to Admin → "Thống kê" (Statistics)
2. View key metrics and charts
3. Analyze popular destinations
4. Review expense trends

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization
- Lazy loading for images
- Pagination on data tables
- Memoization of expensive components
- Optimized re-renders with React hooks

## Future Enhancements
- [ ] Google Maps integration for destinations
- [ ] Real-time collaboration for group trips
- [ ] Mobile app (React Native)
- [ ] Push notifications
- [ ] Payment integration
- [ ] Travel insurance recommendations
- [ ] Weather forecasts
- [ ] Local events/activities API integration

## Troubleshooting

### API Errors
- Check backend service is running
- Verify API endpoint configuration
- Check network connectivity

### Images Not Loading
- Verify image URLs are correct
- Check CORS settings on backend
- Ensure image upload service is working

### Budget Calculations Wrong
- Clear browser cache
- Verify destination pricing data
- Check calculation formulas

## Support
For issues or questions, please create an issue in the project repository.

## License
This project is licensed under the MIT License.
