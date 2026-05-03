# Backend Development Guide

## Core Backend Infrastructure

This guide covers the backend architecture and best practices for the Vietnamese Mountain Tour Website.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Express.js Server                     │
├─────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────┐ │
│ │              Middleware Stack                         │ │
│ │  - CORS, JSON Parser, Error Handler, Validator       │ │
│ └──────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│ │ Tour Routes  │  │Contact Routes│  │Translation   │   │
│ │              │  │              │  │Routes        │   │
│ └──────────────┘  └──────────────┘  └──────────────┘   │
├─────────────────────────────────────────────────────────┤
│ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│ │ Tour         │  │Contact       │  │Translation   │   │
│ │Controllers   │  │Controllers   │  │Controllers   │   │
│ └──────────────┘  └──────────────┘  └──────────────┘   │
├─────────────────────────────────────────────────────────┤
│ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│ │ Tour Model   │  │Contact Model │  │Translation   │   │
│ │              │  │              │  │Model         │   │
│ └──────────────┘  └──────────────┘  └──────────────┘   │
├─────────────────────────────────────────────────────────┤
│                    MongoDB Database                      │
└─────────────────────────────────────────────────────────┘
```

## Project Structure

```
api/
├── controllers/              # Business logic layer
│   ├── tourController.js     # Tour management logic
│   ├── contactController.js  # Contact form logic
│   └── translationController.js  # Translation logic
├── middleware/              # Middleware functions
│   ├── errorHandler.js       # Global error handling
│   └── validation.js         # Input validation rules
├── models/                  # MongoDB schemas
│   ├── Tour.js             # Tour data structure
│   ├── Contact.js          # Contact submission structure
│   └── Translation.js      # Translation key-value pairs
└── utils/                  # Helper functions
    └── helpers.js          # Common utilities

route/
├── tourRoutes.js           # Tour endpoints
├── contactRoutes.js        # Contact endpoints
└── translationRoutes.js    # Translation endpoints

index.js                    # Server entry point
seed.js                     # Database seeding script
.env.example               # Environment variables template
```

## Key Components

### 1. Models (Database Schemas)

**Tour Model** (`api/models/Tour.js`)
- Complete tour information including duration, price, difficulty
- Rating and review tracking
- Booking management
- Multi-language support

**Contact Model** (`api/models/Contact.js`)
- Contact form submissions
- Tour interest tracking
- Priority and status management
- Admin response tracking

**Translation Model** (`api/models/Translation.js`)
- Multi-language support (8 languages)
- Category-based organization
- Activation/deactivation capability

### 2. Controllers (Business Logic)

**Tour Controller** (`api/controllers/tourController.js`)
- CRUD operations for tours
- Search and filtering
- Difficulty and location-based queries
- Booking increment
- Statistics aggregation

**Contact Controller** (`api/controllers/contactController.js`)
- Submit contact forms
- Admin dashboard queries
- Status and priority management
- Response tracking

**Translation Controller** (`api/controllers/translationController.js`)
- Multi-language content management
- Category-based retrieval
- Bulk operations
- Language activation/deactivation

### 3. Routes

All routes follow RESTful conventions:

**Tours**
- `GET /api/tours` - List all tours
- `GET /api/tours/:id` - Get single tour
- `POST /api/tours` - Create tour (admin)
- `PUT /api/tours/:id` - Update tour (admin)
- `DELETE /api/tours/:id` - Delete tour (admin)

**Contacts**
- `POST /api/contact` - Submit form (public)
- `GET /api/contact` - List submissions (admin)
- `PATCH /api/contact/:id/status` - Update status (admin)
- `PATCH /api/contact/:id/respond` - Send response (admin)

**Translations**
- `GET /api/translations/:language` - Get all translations
- `GET /api/translations/:language/:category` - Get by category
- `POST /api/translations` - Create/update (admin)
- `POST /api/translations/bulk` - Bulk create (admin)

### 4. Middleware

**Error Handler** (`api/middleware/errorHandler.js`)
- Centralized error handling
- Consistent error format
- Mongoose error translation
- Development/production modes

**Validation** (`api/middleware/validation.js`)
- Input validation rules
- Field sanitization
- Error formatting
- Express-validator integration

## Development Workflow

### 1. Setup Local Environment

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with local MongoDB URI
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/vietnam-tour
PORT=5000
```

### 2. Seed Database

```bash
npm run seed
```

This will:
- Connect to MongoDB
- Clear existing data
- Seed sample tours
- Seed translations

### 3. Start Development Server

```bash
npm run dev
```

Server starts on `http://localhost:5000`

### 4. Test Endpoints

Use Postman, cURL, or Insomnia to test:

```bash
# Test health check
curl http://localhost:5000/health

# Get all tours
curl http://localhost:5000/api/tours

# Get single tour
curl http://localhost:5000/api/tours/tour_id_here

# Submit contact form
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "subject": "Tour Inquiry",
    "message": "I am interested in tours"
  }'
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    "tours": [...],
    "pagination": {...}
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## Best Practices

### 1. Code Organization
- Keep controllers small and focused
- Extract helper functions to utils
- Use meaningful variable names
- Add comments for complex logic

### 2. Error Handling
- Always use try-catch or asyncHandler
- Return consistent error responses
- Log errors for debugging
- Validate all inputs

### 3. Database Queries
- Use indexes for frequently queried fields
- Implement pagination for list endpoints
- Validate ObjectIds before queries
- Use lean() for read-only queries when possible

### 4. Security
- Validate all inputs (already set up with express-validator)
- Sanitize data before saving
- Use environment variables for sensitive data
- Implement rate limiting (future enhancement)
- Add authentication middleware (future)

### 5. Performance
- Use MongoDB indexes
- Implement pagination (default: 10 per page)
- Limit search results
- Use select() to exclude unnecessary fields
- Cache frequently accessed data (future)

## Common Tasks

### Adding a New Tour Endpoint

1. **Add route in `route/tourRoutes.js`**:
```javascript
router.get('/featured', getToursByFeatured);
```

2. **Create controller method in `api/controllers/tourController.js`**:
```javascript
export const getToursByFeatured = asyncHandler(async (req, res) => {
  const tours = await Tour.find({ featured: true }).limit(5);
  return sendResponse(res, 200, true, 'Featured tours', { tours });
});
```

3. **Test the endpoint**:
```bash
curl http://localhost:5000/api/tours/featured
```

### Adding Validation to a Endpoint

1. **Define validation rules in `api/middleware/validation.js`**:
```javascript
export const validateNewField = [
  body('newField')
    .notEmpty().withMessage('New field is required')
    .isLength({ min: 3 }).withMessage('Minimum 3 characters')
];
```

2. **Apply to route**:
```javascript
router.post('/', validateNewField, validate, createTour);
```

### Adding a Database Field

1. **Update model in `api/models/Tour.js`**:
```javascript
newField: {
  type: String,
  required: true
}
```

2. **Create migration (optional)**:
```javascript
// Update existing documents
await Tour.updateMany({}, { $set: { newField: 'default' } });
```

## Debugging

### Enable Detailed Logging

Add to `index.js`:
```javascript
// Add request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${req.ip}`);
  next();
});
```

### MongoDB Connection Issues

```bash
# Check if MongoDB is running
mongosh

# Check connection string
echo $MONGO_URI

# Use MongoDB Atlas if local setup fails
# Update .env: MONGO_URI=mongodb+srv://...
```

### Port Already in Use

```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
PORT=5001
```

## Testing Checklist

- [ ] All GET endpoints return data
- [ ] POST endpoints validate inputs
- [ ] PUT/PATCH endpoints update data correctly
- [ ] DELETE endpoints remove data
- [ ] Pagination works correctly
- [ ] Filtering works correctly
- [ ] Search functionality works
- [ ] Error handling returns proper status codes
- [ ] Database indexes improve query speed

## Deployment Checklist

Before deploying to production:

- [ ] Set `NODE_ENV=production`
- [ ] Use MongoDB Atlas or managed database
- [ ] Configure CORS_ORIGIN for frontend domain
- [ ] Set strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Add request rate limiting
- [ ] Configure logging/monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Test all endpoints in production environment

## Future Enhancements

1. **Authentication**
   - User registration and login
   - JWT token management
   - Role-based access control

2. **Bookings**
   - Booking creation and management
   - Payment integration (Stripe/PayPal)
   - Booking confirmation emails

3. **Admin Panel API**
   - Dashboard statistics
   - User management
   - Content management

4. **Advanced Features**
   - Image upload and CDN integration
   - Caching layer (Redis)
   - WebSocket for real-time updates
   - GraphQL API alternative

5. **Performance**
   - Implement caching
   - Database query optimization
   - API response compression

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Best Practices](https://docs.mongodb.com/manual/core/)
- [RESTful API Design](https://restfulapi.net/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## Support

For questions or issues, refer to:
- API_DOCUMENTATION.md for endpoint details
- Code comments within controller files
- Mongoose documentation for schema questions
