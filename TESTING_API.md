# API Testing Guide - cURL Examples

## Prerequisites
- Backend server running on `http://localhost:5000`
- curl installed (comes with most systems)
- jq installed (optional, for pretty JSON formatting)

## Quick Test Commands

### Health Check
```bash
curl http://localhost:5000/health
```

---

## Tours API Tests

### Get All Tours
```bash
curl http://localhost:5000/api/tours
```

### Get Tours with Pagination
```bash
curl "http://localhost:5000/api/tours?page=1&limit=5"
```

### Get Tours by Difficulty
```bash
curl http://localhost:5000/api/tours/difficulty/Moderate
```

### Get Tours by Location
```bash
curl "http://localhost:5000/api/tours/location/Sapa"
```

### Search Tours
```bash
curl "http://localhost:5000/api/tours/search?q=mountain"
```

### Get Single Tour
```bash
# Replace TOUR_ID with actual tour ID from database
curl http://localhost:5000/api/tours/TOUR_ID
```

### Get Tour Statistics
```bash
curl http://localhost:5000/api/tours/stats
```

### Create New Tour (Admin)
```bash
curl -X POST http://localhost:5000/api/tours \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Northern Vietnam Adventure",
    "description": "Experience the rich culture and stunning landscapes of northern Vietnam with professional guides",
    "location": "Hanoi, Sapa, Ha Giang",
    "duration": {
      "days": 7,
      "nights": 6
    },
    "difficulty": "Moderate",
    "price": 1299,
    "groupSize": {
      "min": 2,
      "max": 10
    },
    "highlights": ["Mountains", "Local culture", "Adventure activities"],
    "activities": ["Hiking", "Photography", "Cultural exchange"]
  }'
```

### Update Tour (Admin)
```bash
# Replace TOUR_ID with actual tour ID
curl -X PUT http://localhost:5000/api/tours/TOUR_ID \
  -H "Content-Type: application/json" \
  -d '{
    "price": 1399,
    "difficulty": "Challenging"
  }'
```

### Increment Booking
```bash
curl -X PATCH http://localhost:5000/api/tours/TOUR_ID/booking \
  -H "Content-Type: application/json" \
  -d '{
    "count": 2
  }'
```

### Delete Tour (Admin)
```bash
curl -X DELETE http://localhost:5000/api/tours/TOUR_ID
```

---

## Contact API Tests

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+84912345678",
    "subject": "Tour Inquiry",
    "message": "I am very interested in the Sapa Trek Adventure tour. Can you provide more details?",
    "numberOfPeople": 4,
    "budget": "Budget"
  }'
```

### Submit Contact Form with Tour Interest
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "subject": "Booking Request",
    "message": "We want to book this tour for our family vacation",
    "tourInterest": "TOUR_ID",
    "numberOfPeople": 5,
    "preferredDates": {
      "from": "2026-07-01",
      "to": "2026-07-10"
    }
  }'
```

### Get All Contacts (Admin)
```bash
curl http://localhost:5000/api/contact
```

### Get Contacts with Filters (Admin)
```bash
curl "http://localhost:5000/api/contact?status=New&priority=High"
```

### Get Contact Statistics (Admin)
```bash
curl http://localhost:5000/api/contact/stats
```

### Search Contacts (Admin)
```bash
curl "http://localhost:5000/api/contact/search?q=sapa"
```

### Get Single Contact (Admin)
```bash
curl http://localhost:5000/api/contact/CONTACT_ID
```

### Update Contact Status (Admin)
```bash
curl -X PATCH http://localhost:5000/api/contact/CONTACT_ID/status \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Reviewed",
    "priority": "High"
  }'
```

### Respond to Contact (Admin)
```bash
curl -X PATCH http://localhost:5000/api/contact/CONTACT_ID/respond \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Thank you for your inquiry! We will send you detailed information about the tour shortly.",
    "adminId": "ADMIN_USER_ID"
  }'
```

### Delete Contact (Admin)
```bash
curl -X DELETE http://localhost:5000/api/contact/CONTACT_ID
```

---

## Translations API Tests

### Get Available Languages
```bash
curl http://localhost:5000/api/translations/languages
```

### Get All English Translations
```bash
curl http://localhost:5000/api/translations/en
```

### Get English Navigation Translations
```bash
curl http://localhost:5000/api/translations/en/navigation
```

### Get Vietnamese Translations
```bash
curl http://localhost:5000/api/translations/vi
```

### Get Vietnamese Navigation Translations
```bash
curl http://localhost:5000/api/translations/vi/navigation
```

### Create/Update Translation (Admin)
```bash
curl -X POST http://localhost:5000/api/translations \
  -H "Content-Type: application/json" \
  -d '{
    "language": "en",
    "key": "footer.copyright",
    "value": "© 2026 Vietnamese Mountain Tour. All rights reserved.",
    "category": "footer"
  }'
```

### Bulk Create Translations (Admin)
```bash
curl -X POST http://localhost:5000/api/translations/bulk \
  -H "Content-Type: application/json" \
  -d '{
    "language": "es",
    "category": "navigation",
    "translations": [
      {
        "key": "header.home",
        "value": "Inicio"
      },
      {
        "key": "header.tours",
        "value": "Tours"
      },
      {
        "key": "header.about",
        "value": "Acerca de Nosotros"
      }
    ]
  }'
```

### Delete Translation (Admin)
```bash
curl -X DELETE http://localhost:5000/api/translations/en/footer.copyright
```

### Deactivate Language (Admin)
```bash
curl -X PATCH http://localhost:5000/api/translations/es/deactivate
```

### Reactivate Language (Admin)
```bash
curl -X PATCH http://localhost:5000/api/translations/es/reactivate
```

---

## Testing with jq (Pretty Print JSON)

```bash
# Get tours and pretty print JSON
curl http://localhost:5000/api/tours | jq .

# Pretty print with color
curl http://localhost:5000/api/tours | jq '.' -C

# Filter specific field
curl http://localhost:5000/api/tours | jq '.data.tours[0].name'

# Count items
curl http://localhost:5000/api/tours | jq '.data.pagination.total'
```

---

## Error Handling Examples

### Invalid Email
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "invalid-email",
    "subject": "Test",
    "message": "This will fail due to invalid email"
  }'
```

Expected response:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ]
}
```

### Missing Required Field
```bash
curl -X POST http://localhost:5000/api/tours \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Tour"
  }'
```

Expected response:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "description",
      "message": "Description is required"
    }
  ]
}
```

### Non-existent Resource
```bash
curl http://localhost:5000/api/tours/invalid-id
```

Expected response:
```json
{
  "success": false,
  "message": "Tour not found"
}
```

---

## Performance Testing

### Load Testing with Apache Bench
```bash
# Test 1000 requests with 10 concurrent connections
ab -n 1000 -c 10 http://localhost:5000/api/tours

# Generate requests and measure time
ab -n 100 -c 5 http://localhost:5000/api/tours | grep -E "Requests per second|Time per request|Failed requests"
```

### Using wrk (if installed)
```bash
# 4 threads, 100 connections, 30 seconds
wrk -t4 -c100 -d30s http://localhost:5000/api/tours
```

---

## Common curl Options

```bash
# Set custom headers
curl -H "Content-Type: application/json" http://localhost:5000/api/tours

# Follow redirects
curl -L http://localhost:5000/api/tours

# Show response headers
curl -i http://localhost:5000/api/tours

# Verbose (see request/response details)
curl -v http://localhost:5000/api/tours

# Save response to file
curl http://localhost:5000/api/tours > response.json

# Use authentication (when implemented)
curl -H "Authorization: Bearer TOKEN" http://localhost:5000/api/tours

# Send form data
curl -X POST -d "key=value&key2=value2" http://localhost:5000/endpoint

# Set timeout (seconds)
curl --max-time 5 http://localhost:5000/api/tours
```

---

## Scripted Testing

Create a file `test-api.sh`:

```bash
#!/bin/bash

API_URL="http://localhost:5000/api"

echo "Testing Tours API..."
echo "✓ Get all tours"
curl -s "$API_URL/tours" | jq '.success'

echo "✓ Get tour stats"
curl -s "$API_URL/tours/stats" | jq '.data.totalTours'

echo "✓ Search tours"
curl -s "$API_URL/tours/search?q=sapa" | jq '.data.tours | length'

echo ""
echo "Testing Translations API..."
echo "✓ Get available languages"
curl -s "$API_URL/translations/languages" | jq '.data.languages'

echo ""
echo "✓ All tests completed!"
```

Run with: `bash test-api.sh`

---

## Tips

1. **Save Responses**: Pipe output to a file for analysis
   ```bash
   curl http://localhost:5000/api/tours > tours-response.json
   ```

2. **Test with Real Data**: Use IDs from actual database records
   ```bash
   # Get first tour ID
   TOUR_ID=$(curl -s http://localhost:5000/api/tours | jq -r '.data.tours[0]._id')
   curl http://localhost:5000/api/tours/$TOUR_ID
   ```

3. **Monitor Server Logs**: Keep terminal open with `npm run dev` to see server responses

4. **Use Postman**: Import cURL commands directly or use REST Client VS Code extension

5. **Test Pagination**: 
   ```bash
   curl "http://localhost:5000/api/tours?page=2&limit=5"
   ```
