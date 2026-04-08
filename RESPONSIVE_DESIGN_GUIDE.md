# Responsive Design Guide - Travel Planning Application

## Device Breakpoints

The application uses Ant Design's responsive breakpoints:

| Device | Breakpoint | Width Range |
|--------|-----------|-------------|
| Mobile (Small) | xs | ≤ 479px |
| Mobile (Large) | sm | 480px - 767px |
| Tablet (Portrait) | md | 768px - 1023px |
| Tablet (Landscape) | lg | 1024px - 1215px |
| Desktop | xl | 1216px - 1919px |
| Large Desktop | xxl | ≥ 1920px |

## Responsive Design Implementation

### 1. Home Page (Explore Destinations)

**Mobile (xs, sm)**
- Single column layout for destination cards
- Full-width search input
- Stacked filters (type, rating)
- Drawer for advanced filters
- Single card per row

**Tablet (md, lg)**
- 2-3 columns for cards
- Side-by-side search and filters
- Drawer filters on mobile
- 2x2 grid layout

**Desktop (xl, xxl)**
- 4-6 columns for cards
- Full search and filter bar
- Advanced filters visible inline
- 3x3+ grid layout

```tsx
<Row gutter={[16, 16]}>
  {destinations.map(dest => (
    <Col key={dest.id} xs={24} sm={12} md={8} lg={6}>
      <DestinationCard {...} />
    </Col>
  ))}
</Row>
```

### 2. Destination Admin Management

**Mobile (xs, sm)**
- Single column table (horizontal scroll for large data)
- Image column hidden (responsive: ['md'])
- Floating action button for "Add New"
- Vertical button grouping

**Tablet (md)**
- 2 columns for images and name
- Show more fields
- Horizontal button grouping

**Desktop (lg, xl, xxl)**
- Full table with all columns visible
- Expanded pricing information
- Side-by-side actions

```tsx
const columns: Column[] = [
  {
    title: 'Ảnh',
    dataIndex: 'image',
    responsive: ['md'],  // Only show on md and up
  },
  {
    title: 'Chi phí',
    key: 'price',
    responsive: ['lg'],  // Only show on lg and up
  },
];
```

### 3. Create Itinerary Page

**Mobile (xs, sm)**
- Single column layout for days
- Full-width day cards
- Stacked destination cards within days
- Vertical ordering buttons
- Modal for destination selection

**Tablet (md)**
- 2 columns per row
- Medium-sized cards
- Accessible controls

**Desktop (lg, xl)**
- 3-4 columns per row
- Large cards with full details
- Smooth drag-and-drop (if implemented)

```tsx
<Row gutter={[16, 16]}>
  {days.map(day => (
    <Col key={day.dayNumber} xs={24} md={12} lg={8}>
      <Card>{/* Day content */}</Card>
    </Col>
  ))}
</Row>
```

### 4. Budget Management Page

**Mobile (xs, sm)**
- Summary cards stacked vertically
- Single column layout
- Simplified charts (remove legend if needed)
- Full-width table with horizontal scroll
- Drawer for advanced options

**Tablet (md)**
- 2x2 grid for summary cards
- Side-by-side charts or stacked
- Better chart spacing

**Desktop (lg, xl)**
- 4-column grid for summary cards
- Side-by-side charts
- Full-width table with all columns
- Expanded statistics

```tsx
<Row gutter={16}>
  <Col xs={24} sm={12} md={6}>
    <Card>
      <Statistic {...} />
    </Card>
  </Col>
</Row>
```

### 5. Statistics Dashboard

**Mobile (xs, sm)**
- Stacked statistics cards
- Single chart per row
- Alternative data visualization (tables instead of charts)
- Simplified legends

**Tablet (md)**
- 2 statistics cards per row
- Charts: 1 per row
- Better spacing

**Desktop (lg, xl)**
- 4 statistics cards per row
- Charts: 2 per row
- Full visualizations

## Responsive Components

### Ant Design Grid System
```tsx
// Usage pattern
<Row gutter={[16, 16]} justify="space-between" align="middle">
  <Col xs={24} sm={12} md={8} lg={6} xl={4}>
    Content
  </Col>
</Row>
```

### Responsive Typography
- Use `<h1>` - `<h3>` for headings
- Adjust font sizes with CSS media queries if needed
- Use `Space` component for consistent spacing

### Responsive Forms
```tsx
<Row gutter={16}>
  <Col xs={24} sm={12}>    {/* Full width on mobile */}
    <Form.Item>
      <Input />
    </Form.Item>
  </Col>
  <Col xs={24} sm={12}>    {/* Half width on tablet+ */}
    <Form.Item>
      <Input />
    </Form.Item>
  </Col>
</Row>
```

### Responsive Tables
- Use `scroll={{ x: 900 }}` for horizontal scrolling on mobile
- Hide columns using `responsive` property
- Collapse columns on mobile to drawer view

### Responsive Images
```tsx
<img
  src={imageUrl}
  style={{
    width: '100%',
    maxWidth: '500px',
    height: 'auto',
    borderRadius: '4px',
  }}
/>
```

## Mobile-First Testing Checklist

### Screen Sizes to Test
- [ ] iPhone SE (375px)
- [ ] iPhone 12/13 (390px)
- [ ] Samsung S21 (412px)
- [ ] iPad (768px)
- [ ] iPad Pro (1024px)
- [ ] Laptop (1366px)
- [ ] Desktop (1920px)

### Touch Interaction Testing
- [ ] All buttons are 44px+ (min 44x44 for touch targets)
- [ ] Buttons have proper spacing (avoid accidental clicks)
- [ ] Forms have adequate field height
- [ ] Modals have close buttons accessible
- [ ] No horizontal scroll on mobile

### Navigation Testing
- [ ] Menu works on mobile
- [ ] Breadcrumbs are accessible
- [ ] Page titles are visible
- [ ] Drawers slide smoothly
- [ ] Buttons are clickable

### Content Testing
- [ ] Text is readable (no horizontal scroll)
- [ ] Images load properly on all sizes
- [ ] Tables are usable (horizontal scroll or collapsed)
- [ ] Forms are usable (input fields large enough)
- [ ] Content is not cut off

### Performance Testing
- [ ] Page loads quickly on mobile networks
- [ ] Images are optimized
- [ ] Minimal JavaScript
- [ ] Smooth scrolling
- [ ] Animations don't lag

## CSS Media Query Patterns

```css
/* Mobile First Approach */
.container {
  display: grid;
  grid-template-columns: 1fr;  /* 1 column on mobile */
}

@media (min-width: 768px) {
  .container {
    grid-template-columns: 1fr 1fr;  /* 2 columns on tablet */
  }
}

@media (min-width: 1024px) {
  .container {
    grid-template-columns: repeat(4, 1fr);  /* 4 columns on desktop */
  }
}
```

## Ant Design Responsive Utilities

### useBreakpoint Hook
```tsx
import { useBreakpoint } from 'antd';

const SomeComponent = () => {
  const screens = useBreakpoint();
  
  return screens.md ? (
    <DesktopView />
  ) : (
    <MobileView />
  );
};
```

### Responsive Display Properties
```tsx
// Hide on mobile, show on md and up
<div style={{ display: screens.md ? 'block' : 'none' }}>
  Content for desktop
</div>

// Show on mobile and sm, hide on md and up
<div style={{ display: screens.md ? 'none' : 'block' }}>
  Content for mobile
</div>
```

## Common Issues & Solutions

### Issue: Text too small on mobile
**Solution**: Use relative font sizes or increase heading levels

### Issue: Buttons too close together
**Solution**: Increase gutter spacing or use Space component

### Issue: Table doesn't fit on mobile
**Solution**: Use responsive columns or implement horizontal scroll

### Issue: Modal takes full screen on mobile
**Solution**: Set max-width and let it scale down with padding

### Issue: Images stretched on mobile
**Solution**: Use aspect-ratio or set max-width

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Chrome/Safari

## Testing Tools

### Built-in DevTools
- Chrome DevTools (F12 → Toggle device toolbar)
- Firefox Developer Tools
- Safari Developer Tools

### Mobile Testing Platforms
- https://responsively.app/
- https://www.browserstack.com/
- https://www.lambdatest.com/

### Online Tools
- https://mobiledevicechooser.com/
- https://responsivedesignchecker.com/

## Performance Metrics for Mobile

- First Contentful Paint (FCP): < 1.8s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.8s

## Recommendations

1. **Always test on real devices** when possible
2. **Use Chrome DevTools** for initial responsive testing
3. **Follow mobile-first approach** in development
4. **Test both portrait and landscape** orientations
5. **Verify touch interactions** work correctly
6. **Check performance** on slow networks
7. **Use CSS Grid and Flexbox** for layouts
8. **Implement service workers** for offline support
9. **Optimize images** for mobile
10. **Use lazy loading** for heavy components
