# Vietnamese Mountain Tour Website - Backend API Documentation

## Overview
This is the backend server for the Vietnamese Mountain Tour Website. It provides RESTful APIs for managing tours, contact submissions, and multi-language translations.

## Tech Stack
- **Runtime**: Node.js (ES Modules)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Express Validator
- **Environment**: dotenv

## Getting Started

### Prerequisites
- Node.js 16.x or higher
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd vietnamese-mountain-tour
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your MongoDB URI and other configurations.

4. Start the development server:
```bash
npm run dev
```

Server will start on `http://localhost:5000`

## API Endpoints

### Tours API (`/api/tours`)

#### Get All Tours
```
GET /api/tours
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 10, max: 100)
  - location: string (filter by location)
  - difficulty: string (Easy, Moderate, Challenging)
  - minPrice: number
  - maxPrice: number
  - isActive: boolean

Response:
{
  "success": true,
  "message": "Tours retrieved successfully",
  "data": {
    "tours": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "pages": 5
    }
  }
}
```

#### Get Tour by ID
```
GET /api/tours/:id

Response:
{
  "success": true,
  "message": "Tour retrieved successfully",
  "data": {
    "tour": {...}
  }
}
```

#### Search Tours
```
GET /api/tours/search?q=keyword

Response:
{
  "success": true,
  "message": "Search completed successfully",
  "data": {
    "tours": [...]
  }
}
```

#### Get Tours by Difficulty
```
GET /api/tours/difficulty/:difficulty
Path Parameters:
  - difficulty: Easy | Moderate | Challenging
```

#### Get Tours by Location
```
GET /api/tours/location/:location
```

#### Get Tour Statistics
```
GET /api/tours/stats

Response:
{
  "success": true,
  "message": "Statistics retrieved successfully",
  "data": {
    "totalTours": 50,
    "totalBookings": 200,
    "byDifficulty": [
      {
        "_id": "Easy",
        "count": 15,
        "avgPrice": 500,
        "maxPrice": 800,
        "minPrice": 300
      }
    ]
  }
}
```

#### Create Tour (Admin)
```
POST /api/tours
Content-Type: application/json

{
  "name": "Sapa Trek Adventure",
  "description": "Experience the stunning mountain landscape of Sapa with local guides",
  "location": "Sapa, Lao Cai",
  "duration": {
    "days": 3,
    "nights": 2
  },
  "difficulty": "Moderate",
  "price": 599,
  "groupSize": {
    "min": 2,
    "max": 12
  },
  "highlights": ["Mountain views", "Local culture", "Traditional villages"],
  "activities": ["Hiking", "Photography", "Cultural exchange"],
  "accommodation": "Standard",
  "meals": {
    "included": ["Breakfast", "Lunch", "Dinner"],
    "dietary": "Vegetarian options available"
  }
}
```

#### Update Tour (Admin)
```
PUT /api/tours/:id
Content-Type: application/json
Body: (same fields as create, fields are optional)
```

#### Delete Tour (Admin)
```
DELETE /api/tours/:id
```

#### Increment Booking
```
PATCH /api/tours/:id/booking
Content-Type: application/json

{
  "count": 2
}
```

---

### Contact API (`/api/contact`)

#### Submit Contact Form
```
POST /api/contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+84912345678",
  "subject": "Tour Inquiry",
  "message": "I'm interested in the Sapa Trek Adventure tour",
  "tourInterest": "tour_id_here",
  "preferredDates": {
    "from": "2026-06-01",
    "to": "2026-06-03"
  },
  "numberOfPeople": 4,
  "budget": "Budget",
  "special_requests": "Vegetarian meals needed"
}

Response:
{
  "success": true,
  "message": "Contact submission received successfully",
  "data": {
    "contact": {...},
    "message": "We will get back to you soon!"
  }
}
```

#### Get All Contacts (Admin)
```
GET /api/contact
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 10)
  - status: New | Reviewed | Responded | Archived
  - priority: Low | Normal | High

Response:
{
  "success": true,
  "message": "Contacts retrieved successfully",
  "data": {
    "contacts": [...],
    "pagination": {...}
  }
}
```

#### Get Contact by ID (Admin)
```
GET /api/contact/:id
```

#### Update Contact Status (Admin)
```
PATCH /api/contact/:id/status
Content-Type: application/json

{
  "status": "Reviewed",
  "priority": "High"
}
```

#### Respond to Contact (Admin)
```
PATCH /api/contact/:id/respond
Content-Type: application/json

{
  "message": "Thank you for your inquiry. We will contact you soon.",
  "adminId": "admin_user_id"
}
```

#### Get Contact Statistics (Admin)
```
GET /api/contact/stats

Response:
{
  "success": true,
  "message": "Statistics retrieved successfully",
  "data": {
    "total": 150,
    "byStatus": [...],
    "byPriority": [...],
    "recent": [...]
  }
}
```

#### Search Contacts (Admin)
```
GET /api/contact/search?q=keyword
```

#### Delete Contact (Admin)
```
DELETE /api/contact/:id
```

---

### Translations API (`/api/translations`)

#### Get Translations by Language
```
GET /api/translations/:language
Path Parameters:
  - language: en | vi | es | fr | de | ja | zh

Query Parameters:
  - category: navigation | hero | tours | contact | footer | common (optional)

Response:
{
  "success": true,
  "message": "Translations retrieved successfully",
  "data": {
    "language": "en",
    "translations": {
      "header.home": "Home",
      "header.tours": "Tours",
      "header.about": "About Us"
    }
  }
}
```

#### Get Translations by Category
```
GET /api/translations/:language/:category
```

#### Get Available Languages
```
GET /api/translations/languages

Response:
{
  "success": true,
  "message": "Languages retrieved successfully",
  "data": {
    "languages": ["en", "vi", "es", "fr"]
  }
}
```

#### Create/Update Translation (Admin)
```
POST /api/translations
Content-Type: application/json

{
  "language": "en",
  "key": "header.home",
  "value": "Home",
  "category": "navigation"
}
```

#### Bulk Create Translations (Admin)
```
POST /api/translations/bulk
Content-Type: application/json

{
  "language": "vi",
  "category": "navigation",
  "translations": [
    {
      "key": "header.home",
      "value": "Trang Chủ"
    },
    {
      "key": "header.tours",
      "value": "Các Tour"
    }
  ]
}
```

#### Delete Translation (Admin)
```
DELETE /api/translations/:language/:key
```

#### Deactivate Language (Admin)
```
PATCH /api/translations/:language/deactivate
```

#### Reactivate Language (Admin)
```
PATCH /api/translations/:language/reactivate
```

---

## Data Models

### Tour Schema
```javascript
{
  name: String (required),
  description: String (required),
  shortDescription: String,
  location: String (required),
  duration: {
    days: Number (required),
    nights: Number
  },
  difficulty: String (Easy | Moderate | Challenging),
  price: Number (required),
  groupSize: {
    min: Number,
    max: Number (required)
  },
  highlights: [String],
  activities: [String],
  accommodation: String (Budget | Standard | Luxury),
  meals: {
    included: [String],
    dietary: String
  },
  includedServices: [String],
  excludedServices: [String],
  seasonAvailable: [String],
  image: {
    url: String,
    alt: String
  },
  gallery: [
    {
      url: String,
      alt: String
    }
  ],
  rating: Number (0-5),
  reviews: Number,
  maxBookings: Number,
  bookingsCount: Number,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Contact Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  phone: String,
  subject: String (required),
  message: String (required),
  tourInterest: ObjectId (ref: Tour),
  preferredDates: {
    from: Date,
    to: Date
  },
  numberOfPeople: Number,
  budget: String,
  special_requests: String,
  status: String (New | Reviewed | Responded | Archived),
  priority: String (Low | Normal | High),
  response: {
    repliedBy: ObjectId,
    repliedAt: Date,
    message: String
  },
  ipAddress: String,
  userAgent: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Translation Schema
```javascript
{
  language: String (en | vi | es | fr | de | ja | zh),
  key: String (required),
  value: String (required),
  category: String (navigation | hero | tours | contact | footer | common),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email"
    }
  ]
}
```

### HTTP Status Codes
- `200`: OK - Request succeeded
- `201`: Created - Resource created successfully
- `400`: Bad Request - Invalid input or validation error
- `404`: Not Found - Resource not found
- `500`: Internal Server Error - Server-side error

## Project Structure

```
.
├── api/
│   ├── controllers/          # Business logic
│   │   ├── tourController.js
│   │   ├── contactController.js
│   │   └── translationController.js
│   ├── middleware/           # Middleware functions
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/              # MongoDB schemas
│   │   ├── Tour.js
│   │   ├── Contact.js
│   │   └── Translation.js
│   └── utils/               # Helper functions
│       └── helpers.js
├── route/                   # Route handlers
│   ├── tourRoutes.js
│   ├── contactRoutes.js
│   └── translationRoutes.js
├── index.js                 # Server entry point
├── package.json
├── .env.example
└── README.md
```

## Development

### Running Tests
```bash
npm test
```

### Code Style
This project follows standard Node.js/JavaScript conventions. Use:
- camelCase for variables and functions
- PascalCase for classes and models
- 2-space indentation

### Git Workflow
1. Create a feature branch from `main`
2. Commit changes with clear messages
3. Push and create a pull request
4. Wait for code review before merging

## Deployment

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use MongoDB Atlas connection string
- Configure CORS_ORIGIN for your frontend domain
- Use strong JWT_SECRET
- Configure email credentials

### Deployment Platforms
- **Vercel**: Supports serverless Node.js
- **Heroku**: Traditional Node.js deployment
- **AWS**: EC2, Lambda, or Elastic Beanstalk
- **DigitalOcean**: App Platform or Droplets
- **Railway**: Modern Node.js hosting

## Future Enhancements
- [ ] User authentication and authorization
- [ ] Payment integration (Stripe, PayPal)
- [ ] Email notifications for contacts
- [ ] Image upload and management
- [ ] Advanced analytics
- [ ] Rate limiting and security headers
- [ ] Booking management system
- [ ] Admin dashboard API

## Support
For issues or questions, contact: admin@vietnammountaintour.com

## License
ISC
