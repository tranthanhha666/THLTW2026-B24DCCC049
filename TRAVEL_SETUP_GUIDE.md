# Travel Planning Application - Complete Setup Guide

## Quick Start

### Prerequisites
- Node.js 14+ and npm/yarn
- Git
- Code editor (VS Code recommended)
- Backend API server running (see Backend Setup below)

### Installation Steps

1. **Clone and Install Dependencies**
```bash
# Install project dependencies
npm install
# or
yarn install
```

2. **Start Development Server**
```bash
npm start
# or
yarn start
```

3. **Access the Application**
- Open http://localhost:8000 in your browser
- Login with your credentials
- Navigate to "Du lịch" (Travel) menu

## Project Structure Overview

```
src/
├── pages/Travel/
│   ├── Home/                    # Explore destinations
│   ├── Destination/             # Admin destination management
│   ├── Itinerary/              # Create and manage itineraries
│   ├── Budget/                 # Budget tracking
│   ├── Statistics/             # Admin statistics dashboard
│   ├── mockData.ts             # Sample data for testing
│   └── README.md               # Travel feature documentation
├── services/Travel/
│   ├── typing.d.ts             # TypeScript definitions
│   ├── destination.ts          # Destination API client
│   ├── itinerary.ts            # Itinerary API client
│   └── budget.ts               # Budget API client
├── models/travel/
│   ├── destination.ts          # Destination state management
│   ├── itinerary.ts            # Itinerary state management
│   └── budget.ts               # Budget state management
└── hooks/
    └── useInitModel.tsx        # Base model hook (existing)
```

## Backend Setup

### Option 1: Mock Data (Development Only)
Use the included mock data for rapid development:

```tsx
// In any Travel page:
import { mockDestinations } from '@/pages/Travel/mockData';

const [destinations, setDestinations] = useState(mockDestinations);
```

### Option 2: Real Backend API

#### Required API Endpoints

**Destinations**
```
GET    /api/travel/destination
GET    /api/travel/destination/:id
POST   /api/travel/destination
PUT    /api/travel/destination/:id
DELETE /api/travel/destination/:id
POST   /api/travel/destination/upload
```

**Itineraries**
```
GET    /api/travel/itinerary
GET    /api/travel/itinerary/:id
POST   /api/travel/itinerary
PUT    /api/travel/itinerary/:id
DELETE /api/travel/itinerary/:id
POST   /api/travel/itinerary/:id/days/:dayNumber/destinations
```

**Budget**
```
GET    /api/travel/budget
GET    /api/travel/budget/:id
POST   /api/travel/budget
PUT    /api/travel/budget/:id
DELETE /api/travel/budget/:id
GET    /api/travel/budget/itinerary/:id/summary
GET    /api/travel/budget/statistics
```

#### Backend Example (Node.js/Express)

```typescript
// routes/travel.ts
import express from 'express';
import { DestinationController } from './controllers/destination';
import { authenticate } from './middleware/auth';

const router = express.Router();

// Destination routes
router.get('/destination', authenticate, DestinationController.getAll);
router.get('/destination/:id', authenticate, DestinationController.getOne);
router.post('/destination', authenticate, DestinationController.create);
router.put('/destination/:id', authenticate, DestinationController.update);
router.delete('/destination/:id', authenticate, DestinationController.delete);
router.post('/destination/upload', authenticate, DestinationController.uploadImage);

// Similar for itinerary and budget...

export default router;
```

## Configuration

### API Base URL

Edit `src/services/base/useInitService.ts` or create a config file:

```typescript
// src/config/api.ts
export const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000',
  timeout: 30000,
  withCredentials: true,
};
```

Then in services:
```typescript
import { API_CONFIG } from '@/config/api';

const API_URL = `${API_CONFIG.baseURL}/api/travel/destination`;
```

### Environment Variables

Create `.env.local`:
```
REACT_APP_API_URL=http://localhost:3000
REACT_APP_ENVIRONMENT=development
```

## Authentication

The application assumes OIDC/Keycloak authentication is already configured. Travel endpoints will automatically include authorization headers.

### Protected Routes

All Travel API endpoints expect:
- Valid JWT token in Authorization header
- User must be authenticated
- User can only access their own data

```typescript
// Authorization header is automatically added by umi.js
// Bearer <JWT_TOKEN>
```

## Database Schema (Reference)

### Destinations Table
```sql
CREATE TABLE destinations (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  type ENUM('beach', 'mountain', 'city', 'historical', 'other'),
  image VARCHAR(500),
  rating DECIMAL(3,2),
  review_count INT,
  viewing_time INT,
  price_food INT,
  price_accommodation INT,
  price_transport INT,
  address VARCHAR(255),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Itineraries Table
```sql
CREATE TABLE itineraries (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  user_id VARCHAR(36) NOT NULL,
  start_date DATE,
  end_date DATE,
  total_days INT,
  total_budget INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Itinerary Days Table
```sql
CREATE TABLE itinerary_days (
  id VARCHAR(36) PRIMARY KEY,
  itinerary_id VARCHAR(36),
  day_number INT,
  date DATE,
  created_at TIMESTAMP,
  FOREIGN KEY (itinerary_id) REFERENCES itineraries(id)
);
```

### Budgets Table
```sql
CREATE TABLE budgets (
  id VARCHAR(36) PRIMARY KEY,
  itinerary_id VARCHAR(36),
  category ENUM('food', 'accommodation', 'transport', 'activity', 'other'),
  description VARCHAR(255),
  planned_amount INT,
  actual_amount INT,
  date DATE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (itinerary_id) REFERENCES itineraries(id)
);
```

## Development Workflow

### 1. Create New Feature
```bash
# Create new TSX page
touch src/pages/Travel/NewFeature/index.tsx

# Create service if needed
touch src/services/Travel/newfeature.ts

# Create model if needed
touch src/models/travel/newfeature.ts
```

### 2. Add Route
Edit `config/routes.ts`:
```typescript
{
  name: 'Feature Name',
  path: '/travel/feature',
  component: './Travel/NewFeature',
}
```

### 3. Follow Patterns
- Use `useInitModel` hook for state management
- Use `useInitService` hook for API calls
- Use Ant Design components
- Implement responsive design with Col/Row

### 4. Test Locally
```bash
# Development server
npm start

# Build for production
npm run build

# Run tests (if configured)
npm test
```

## Common Tasks

### Adding a New Destination Type

1. Update type definition in `src/services/Travel/typing.d.ts`:
```typescript
type: 'beach' | 'mountain' | 'city' | 'historical' | 'eco-tourism' | 'other';
```

2. Add label in components:
```typescript
const TYPE_LABEL = {
  'eco-tourism': { label: 'Eco-tourism', color: 'green' }
};
```

3. Update database schema

### Customizing Budget Categories

1. Edit `CATEGORIES` in `src/pages/Travel/Budget/index.tsx`:
```typescript
const CATEGORIES = [
  { label: 'Ăn uống', value: 'food' },
  { label: 'Lưu trú', value: 'accommodation' },
  { label: 'Shopping', value: 'shopping' },  // New
];
```

2. Update type definition in `typing.d.ts`

3. Update backend validation

### Modifying Destination Fields

1. Add field to `IDestination` interface
2. Update Form component to include new field
3. Update Table columns to display new field
4. Update database schema
5. Update API endpoint

## Troubleshooting

### Common Issues

#### 404 - API Endpoints Not Found
- Check backend is running
- Verify API base URL is correct
- Check network tab in DevTools
- Verify authentication token is sent

#### CORS Errors
- Backend must include CORS headers
```typescript
app.use(cors({
  origin: 'http://localhost:8000',
  credentials: true
}));
```

#### Empty Data in Tables
- Check API response format
- Verify data structure matches interface
- Check console for errors
- Look at Network tab in DevTools

#### Images Not Loading
- Verify image URLs in database
- Check CORS headers for image server
- Use cloudinary or similar if needed

#### Budget Calculations Wrong
- Check data types (should be numbers)
- Verify calculation formulas
- Clear browser cache
- Check backend validation

### Debug Mode

Enable logging:
```typescript
// In any service
const DEBUG = true;

if (DEBUG) {
  console.log('API URL:', url);
  console.log('Request:', params);
  console.log('Response:', result);
}
```

## Performance Optimization

### Image Optimization
```typescript
// Use optimized images
import Image from 'next/image';  // If using Next.js

// Or resize in backend
const imageUrl = `${cdnUrl}/image.jpg?w=500&h=500&fit=crop`;
```

### Lazy Loading
```typescript
import React, { Suspense, lazy } from 'react';

const Statistics = lazy(() => import('@/pages/Travel/Statistics'));

<Suspense fallback={<Spin />}>
  <Statistics />
</Suspense>
```

### Pagination
Always paginate large datasets:
```typescript
const result = await service.getDestinations({
  page: 1,
  pageSize: 20,
});
```

## Deployment

### Build for Production
```bash
npm run build
```

### Environment Configuration
Create `.env.production`:
```
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENVIRONMENT=production
```

### Deploy to Server
```bash
# Copy build files
cp -r dist/* /var/www/html/

# Or use Docker
docker build -t travel-app .
docker run -p 80:3000 travel-app
```

## Security Considerations

1. **Authentication**: All endpoints require valid JWT
2. **Authorization**: Users can only access their own data
3. **Input Validation**: Validate on both frontend and backend
4. **SQL Injection**: Use parameterized queries
5. **XSS Prevention**: Ant Design handles XSS automatically
6. **CSRF Protection**: Token-based CSRF protection
7. **Rate Limiting**: Implement rate limiting on backend
8. **HTTPS Only**: Always use HTTPS in production

## Support & Resources

### Documentation
- [Travel Feature README](./src/pages/Travel/README.md)
- [Responsive Design Guide](./RESPONSIVE_DESIGN_GUIDE.md)
- [Mock Data](./src/pages/Travel/mockData.ts)

### External Resources
- [Ant Design Documentation](https://ant.design/)
- [Umi.js Documentation](https://umijs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hooks](https://react.dev/reference/react)

### Team Contact
- For issues: Create GitHub issue
- For questions: Email team@example.com
- For feature requests: Feature request form

## Version History

- **v1.0.0** (2024-03-10): Initial release
  - Destination exploration
  - Itinerary creation
  - Budget management
  - Admin panel
  - Statistics dashboard

## License

This project is licensed under the MIT License.
