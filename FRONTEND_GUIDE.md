# Frontend Developer Guide - Vietnamese Mountain Tour

## 🎨 Project Overview

This is a vanilla HTML, CSS, and JavaScript frontend for the Vietnamese Mountain Tour Website. It's fully responsive, accessible, and uses a green theme inspired by Vietnam's tea fields and terraced rice fields.

## 🏗️ Project Structure

```
pages/                          # HTML Pages
├── index.html                  # Home page
├── tours.html                  # Tours listing page
├── tour-detail.html           # Individual tour details
├── contact.html               # Contact form page
└── about.html                 # About us page

static/
├── css/                        # Stylesheets
│   ├── style.css              # Global styles & components
│   └── responsive.css         # Media queries & responsive design
├── js/                         # JavaScript
│   └── app.js                 # Main application logic
└── images/                     # Images (placeholder directory)
```

## 🎨 Design System

### Color Palette
```
Primary Green:    #2d5016 (tea field green)
Accent Green:     #4a7c3c (terraced rice field)
Light Accent:     #8bc34a (light foliage)
Text Dark:        #1a1a1a (dark text)
Neutral Light:    #f5f5f5 (light backgrounds)
White:            #ffffff
```

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Base Font Size**: 1rem (16px)
- **Line Height**: 1.6

### Spacing (Based on 1rem = 16px)
- `--spacing-xs`: 0.5rem (8px)
- `--spacing-sm`: 1rem (16px)
- `--spacing-md`: 1.5rem (24px)
- `--spacing-lg`: 2rem (32px)
- `--spacing-xl`: 3rem (48px)
- `--spacing-2xl`: 4rem (64px)

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## 🚀 Getting Started

### 1. Serve Files
Using Python (recommended for development):
```bash
# From the root directory
python -m http.server 8000

# Or from the pages directory
cd pages && python -m http.server 3000
```

Using Node.js with http-server:
```bash
npm install -g http-server
cd pages
http-server -p 3000
```

### 2. Backend API Setup
Make sure your backend is running:
```bash
npm run dev  # In the root directory
```

Backend should be running on `http://localhost:5000`

### 3. Access the Website
Open in browser: `http://localhost:3000` or `http://localhost:8000`

## 📄 Page Descriptions

### Home Page (`index.html`)
- Hero section with call-to-action
- Featured tours carousel
- Why choose us section
- How it works process
- Contact section

### Tours Page (`tours.html`)
- Filterable tour listings
- Sidebar filters (difficulty, location, price)
- Mobile filter toggle
- Pagination support
- Tour cards with ratings

### Tour Detail Page (`tour-detail.html`)
- Full tour information
- Hero image
- Quick info boxes
- Highlights and activities
- Photo gallery
- Daily itinerary
- What's included/excluded
- Sticky booking card
- Call-to-action buttons

### Contact Page (`contact.html`)
- Contact information
- Contact form with validation
- Embedded map
- FAQ section
- Business hours

### About Page (`about.html`)
- Company mission, vision, values
- Company history/story
- Statistics
- Timeline of milestones
- Team member profiles
- Sustainability commitments

## 🔌 API Integration

The frontend uses the backend API at `http://localhost:5000/api/`:

### Tour Endpoints
- `GET /tours` - List all tours with pagination
- `GET /tours/:id` - Get single tour details
- `GET /tours/search?q=query` - Search tours
- `GET /tours/difficulty/:difficulty` - Filter by difficulty
- `GET /tours/location/:location` - Filter by location

### Contact Endpoint
- `POST /contact` - Submit contact form

### Translation Endpoint
- `GET /translations/:language` - Get translations for language

## 🎯 Key Features

### ✅ Vanilla JavaScript (No Frameworks)
- Pure DOM manipulation
- Fetch API for HTTP requests
- Event listeners for interactivity
- LocalStorage for language preference

### ✅ Responsive Design
- Mobile-first CSS approach
- Flexbox and CSS Grid layouts
- Mobile menu toggle
- Adaptive images and text
- Touch-friendly buttons

### ✅ Accessibility
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Color contrast compliance
- Focus states

### ✅ Performance
- No external dependencies
- Minimal CSS (single stylesheet)
- Efficient JavaScript
- Lazy loading for images
- Optimized animations

### ✅ Multi-Language Support
- Language switcher
- Data i18n attributes
- LocalStorage language persistence
- Easy to add new languages

## 📝 HTML Structure

### Main Components

#### Header
```html
<header>
  <div class="header-top"><!-- Top info bar --></div>
  <div class="header-nav"><!-- Logo & Navigation --></div>
</header>
```

#### Hero Section
```html
<section class="hero">
  <div class="hero-content">
    <h1>Explore Vietnam's Mountains</h1>
    <p>Subtitle</p>
    <a href="#" class="btn btn-primary">CTA Button</a>
  </div>
</section>
```

#### Cards
```html
<div class="card">
  <div class="card-header"><!-- Header content --></div>
  <div class="card-body"><!-- Main content --></div>
  <div class="card-footer"><!-- Footer content --></div>
</div>
```

#### Forms
```html
<form>
  <div class="form-group">
    <label for="field">Label</label>
    <input type="text" id="field" name="field">
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>
```

## 🎨 CSS Architecture

### Global Styles (`style.css`)
- CSS Variables (colors, spacing, typography)
- Reset & base styles
- Typography styles
- Component styles (buttons, cards, forms, alerts)
- Layout utilities
- Header & navigation
- Hero section
- Footer
- Utility classes

### Responsive Styles (`responsive.css`)
- Mobile-first approach
- Tablet adjustments
- Desktop adjustments
- Print styles
- Accessibility (prefers-reduced-motion)
- Dark mode support

## 🔧 JavaScript Functionality

### Main Functions (in `app.js`)

#### Initialization
- `initializeApp()` - Initialize on page load
- `setupEventListeners()` - Setup all event handlers
- `setActiveNavigation()` - Highlight current page

#### API Functions
- `fetchFromAPI(endpoint)` - Fetch data from backend
- `postToAPI(endpoint, data)` - Post data to backend

#### Translation Functions
- `loadTranslations(language)` - Load translations
- `t(key)` - Get translation by key
- `changeLanguage(language)` - Switch language
- `applyTranslations()` - Update DOM with translations

#### Tours Functions
- `loadTours(filters)` - Load tours with filters
- `renderTours(tourList)` - Render tour cards
- `getTourDetail(tourId)` - Get single tour
- `renderPagination(pagination)` - Render pagination

#### Form Functions
- `submitContactForm(formData)` - Submit contact form

#### UI Helpers
- `showAlert(message, type)` - Show notification
- `showLoadingSpinner(elementId)` - Show loading state

## 📱 Mobile Features

- **Mobile Menu**: Hamburger menu for navigation
- **Touch Friendly**: Large tap targets (min 44px)
- **Responsive Images**: Background images with fallbacks
- **Flexible Grids**: Adapt from single column to multi-column
- **Form Optimization**: Font-size 16px to prevent iOS zoom

## 🔍 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Development Workflow

### 1. Add New Page
```bash
# Create new HTML file in /pages
cp pages/tour-detail.html pages/new-page.html
```

### 2. Update Styles
- Modify `static/css/style.css` for component styles
- Modify `static/css/responsive.css` for responsive behavior

### 3. Add JavaScript
- Add functions to `static/js/app.js`
- Use existing patterns (async/await, error handling)

### 4. Add Images
- Place in `static/images/`
- Update image paths in HTML

### 5. Update Content
- Edit HTML content directly
- Or use data attributes for translation keys

## 🧪 Testing

### Manual Testing Checklist
- [ ] Test on mobile (320px, 375px, 768px, 1024px+)
- [ ] Test navigation on all pages
- [ ] Test form submission
- [ ] Test language switching
- [ ] Test tour filters
- [ ] Test search functionality
- [ ] Test responsive images
- [ ] Test keyboard navigation
- [ ] Test touch interactions (mobile)
- [ ] Test with slow network (DevTools throttling)

### Browser DevTools
- Mobile Emulation (Chrome DevTools)
- Responsive Design Mode (Firefox)
- Console for error checking
- Network tab for API calls

## 🐛 Common Issues & Solutions

### API Connection Error
**Problem**: "Error loading data" alert shows
**Solution**: 
1. Check backend is running on `http://localhost:5000`
2. Verify API endpoints in `app.js`
3. Check browser console for CORS errors

### Page Not Loading
**Problem**: Blank page or 404 error
**Solution**:
1. Check file paths in HTML
2. Verify you're serving from correct directory
3. Check browser console for 404s

### Styling Issues
**Problem**: Colors/layout look wrong
**Solution**:
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Check CSS variable values in style.css

### JavaScript Not Working
**Problem**: Interactive features don't work
**Solution**:
1. Check browser console for errors
2. Verify API is responding
3. Check network requests in DevTools

## 📚 Resources

- [MDN Web Docs](https://developer.mozilla.org/) - HTML/CSS/JS reference
- [Can I Use](https://caniuse.com/) - Browser compatibility
- [CSS-Tricks](https://css-tricks.com/) - CSS guides
- [Web Accessibility](https://www.w3.org/WAI/) - A11y standards

## 🎓 Learning Resources

### CSS Grid & Flexbox
- CSS Grid layout for page layouts
- Flexbox for component layouts
- Responsive design with media queries

### JavaScript Patterns
- Async/await for API calls
- Event delegation for performance
- LocalStorage for persistence
- Fetch API for HTTP requests

### HTML Best Practices
- Semantic HTML for accessibility
- Data attributes for configuration
- Proper form structure
- ARIA labels where needed

## 🔐 Security

- No user input directly inserted into DOM (XSS prevention)
- Form validation on client side
- HTTPS recommended for production
- No sensitive data in localStorage
- CORS headers on backend

## 🚀 Deployment

### Static File Hosting
- Netlify (recommended - free, easy)
- GitHub Pages
- Vercel
- AWS S3 + CloudFront

### Steps
1. Build/bundle if needed (not needed for vanilla)
2. Upload all files to hosting service
3. Update API base URL for production
4. Test all pages and functionality
5. Monitor for errors (DevTools, logs)

## 📞 Support & Updates

For questions or issues:
1. Check browser console for errors
2. Review API_DOCUMENTATION.md for backend
3. Check BACKEND_GUIDE.md for API setup
4. Review code comments and documentation

## 🎯 Future Enhancements

- [ ] Dark mode toggle
- [ ] User authentication UI
- [ ] Booking confirmation page
- [ ] PDF tour itineraries
- [ ] Image galleries with lightbox
- [ ] Live chat widget
- [ ] Newsletter signup
- [ ] User reviews section
- [ ] Maps integration (Google Maps)
- [ ] Progressive Web App (PWA) features

## ✅ Quality Checklist

- [ ] All pages render correctly on mobile (320px)
- [ ] All pages render correctly on desktop (1024px+)
- [ ] No console errors
- [ ] No 404s in network tab
- [ ] API calls working
- [ ] Forms submitting
- [ ] Language switching working
- [ ] Navigation working
- [ ] Images loading
- [ ] Buttons clickable
- [ ] Text readable (contrast, size)
- [ ] Touch targets >= 44px
- [ ] Performance good (< 3s load time)

---

**Status**: ✅ **COMPLETE** - Fully functional, responsive frontend ready for use
