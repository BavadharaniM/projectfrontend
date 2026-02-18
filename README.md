# THALIR Dashboard - Frontend README

This is the React frontend for the THALIR Inventory Management Dashboard.

## Project Setup

### Prerequisites
- Node.js 16 or higher
- npm 7 or higher

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.js           # Navigation sidebar
│   ├── Dashboard.js         # Main dashboard view
│   ├── ProductManagement.js # Product CRUD operations
│   ├── OrderHistory.js      # Order management
│   ├── Analytics.js         # Revenue analytics
│   ├── Inventory.js         # Inventory management
│   ├── Settings.js          # Application settings
│   └── SalesChart.js        # Sales chart component
├── services/
│   └── apiService.js        # API client and services
├── styles/
│   └── App.css             # Global styles
├── App.js                   # Main app component
└── index.js                # Entry point
```

## Available Scripts

### `npm start`
Runs the app in development mode.
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm run build`
Builds the app for production to the `build` folder.

### `npm test`
Launches the test runner in interactive watch mode.

## Features

### Dashboard
- Real-time metrics display
- Sales performance chart (Line chart with Recharts)
- Recent orders table
- Inventory status overview

### Product Management
- View all products with pagination
- Add new products
- Edit existing products
- Delete products
- Track product SKU, price, and inventory

### Order Management
- View order history
- Track order status (Pending, Shipped, Delivered)
- Monitor payment status
- Download order information

### Revenue Analytics
- Monthly revenue comparison
- Target vs actual analysis
- Growth percentage tracking
- Key performance insights

### Inventory Management
- Real-time stock monitoring
- Low stock alerts
- Automatic reorder notifications
- Inventory status dashboard

### Settings
- Business configuration
- User account management
- Password management
- Low stock threshold settings

## API Integration

The frontend communicates with the Spring Boot backend through RESTful APIs.

Base URL: `http://localhost:8080/api`

### Product APIs
- GET `/products` - Get all products
- GET `/products/{id}` - Get product by ID
- POST `/products` - Create new product
- PUT `/products/{id}` - Update product
- DELETE `/products/{id}` - Delete product
- GET `/products/low-stock/list` - Get low stock products

### Order APIs
- GET `/orders` - Get all orders
- GET `/orders/{id}` - Get order by ID
- POST `/orders` - Create new order
- PUT `/orders/{id}` - Update order
- DELETE `/orders/{id}` - Delete order
- GET `/orders/revenue/total` - Get total revenue

### Dashboard APIs
- GET `/dashboard/metrics` - Get dashboard metrics

## Styling

The application uses custom CSS for styling with a professional, modern design:
- Color scheme: Blues, greens, and grays
- Responsive grid layouts
- Interactive cards and tables
- Mobile-friendly design

## Dependencies

- **react**: UI framework
- **react-dom**: DOM rendering
- **axios**: HTTP client
- **recharts**: Chart library
- **react-icons**: Icon library
- **react-router-dom**: Routing (included in package.json)

## Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:8080/api
```

## Troubleshooting

### "Cannot GET /" error
- Ensure the development server is running: `npm start`
- Check if port 3000 is available

### API connection errors
- Ensure backend is running on port 8080
- Check if CORS is properly configured
- Verify API base URL in `apiService.js`

### Dependencies installation fails
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules
rm -rf node_modules

# Reinstall
npm install
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimization

- Lazy loading of components
- Efficient API calls with axios
- Optimized re-renders with React hooks
- CSS minification in production build

## Future Enhancements

- User authentication and authorization
- Export reports to PDF/Excel
- Advanced filtering and search
- Real-time notifications
- Dark mode theme
- Multi-language support
- Mobile app version

## Support

For issues or feature requests, please contact the development team.
