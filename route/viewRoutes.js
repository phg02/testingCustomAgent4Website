import express from 'express';
import Tour from '../api/models/Tour.js';
import Contact from '../api/models/Contact.js';
import Translation from '../api/models/Translation.js';
import { asyncHandler } from '../api/utils/helpers.js';

const router = express.Router();

// ==============================
// View Controller Functions
// ==============================

// Get translations for template context
const getTranslations = asyncHandler(async (language = 'en') => {
  const translations = await Translation.find({ language, isActive: true });
  const result = {};
  translations.forEach((item) => {
    result[item.key] = item.value;
  });
  return result;
});

// Default translations fallback
const defaultTranslations = {
  'header.welcome': 'Welcome to Vietnamese Mountain Tour',
  'nav.home': 'Home',
  'nav.tours': 'Tours',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'hero.title': 'Explore Vietnam\'s Mountains',
  'hero.subtitle': 'Unforgettable adventures await in the heart of Southeast Asia',
  'btn.explore': 'Explore Tours',
  'btn.viewAll': 'View All Tours',
  'btn.details': 'View Details',
  'btn.book': 'Book Now',
  'btn.send': 'Send Message',
  'footer.about': 'About Us',
  'footer.quick': 'Quick Links',
  'footer.contact': 'Contact Info',
  'footer.follow': 'Follow Us',
  'footer.copyright': '© 2026 Vietnamese Mountain Tour. All rights reserved.',
};

// ==============================
// View Routes - Render EJS Templates
// ==============================

// Home Page
router.get('/', asyncHandler(async (req, res) => {
  try {
    const language = req.query.lang || req.cookies?.language || 'en';
    const featuredTours = await Tour.find({ isActive: true }).limit(3);
    let i18n = await getTranslations(language);
    i18n = { ...defaultTranslations, ...i18n };

    res.render('index', {
      title: 'Home - Vietnamese Mountain Tour',
      featuredTours,
      language,
      i18n,
      currentPage: 'home',
    });
  } catch (err) {
    console.error('Error rendering home page:', err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load home page',
    });
  }
}));

// Tours Listing Page
router.get('/tours', asyncHandler(async (req, res) => {
  try {
    const language = req.query.lang || req.cookies?.language || 'en';
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Get filters from query
    const filters = {};
    if (req.query.difficulty) filters.difficulty = req.query.difficulty;
    if (req.query.location) filters.location = new RegExp(req.query.location, 'i');
    if (req.query.minPrice || req.query.maxPrice) {
      filters.price = {};
      if (req.query.minPrice) filters.price.$gte = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) filters.price.$lte = parseFloat(req.query.maxPrice);
    }
    filters.isActive = true;

    const tours = await Tour.find(filters).skip(skip).limit(limit);
    const total = await Tour.countDocuments(filters);
    const totalPages = Math.ceil(total / limit);

    let i18n = await getTranslations(language);
    i18n = { ...defaultTranslations, ...i18n };

    // Get unique locations and difficulties for filter dropdowns
    const locations = await Tour.distinct('location');
    const difficulties = ['Easy', 'Moderate', 'Challenging'];

    res.render('tours', {
      title: 'Tours - Vietnamese Mountain Tour',
      tours,
      currentPage: page,
      totalPages,
      total,
      limit,
      language,
      i18n,
      locations,
      difficulties,
      filters: req.query,
      pageRoute: 'tours',
    });
  } catch (err) {
    console.error('Error rendering tours page:', err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load tours page',
    });
  }
}));

// Tour Detail Page
router.get('/tour/:id', asyncHandler(async (req, res) => {
  try {
    const language = req.query.lang || req.cookies?.language || 'en';
    const tour = await Tour.findById(req.params.id);

    if (!tour) {
      return res.status(404).render('404', {
        title: 'Tour Not Found',
        message: 'The tour you are looking for does not exist.',
      });
    }

    let i18n = await getTranslations(language);
    i18n = { ...defaultTranslations, ...i18n };

    res.render('tour-detail', {
      title: `${tour.name} - Vietnamese Mountain Tour`,
      tour,
      language,
      i18n,
      currentPage: 'tour-detail',
    });
  } catch (err) {
    console.error('Error rendering tour detail page:', err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load tour details',
    });
  }
}));

// Contact Page
router.get('/contact', asyncHandler(async (req, res) => {
  try {
    const language = req.query.lang || req.cookies?.language || 'en';
    const tours = await Tour.find({ isActive: true }).select('_id name location');
    let i18n = await getTranslations(language);
    i18n = { ...defaultTranslations, ...i18n };

    res.render('contact', {
      title: 'Contact Us - Vietnamese Mountain Tour',
      tours,
      language,
      i18n,
      currentPage: 'contact',
      tourId: req.query.tour || null,
    });
  } catch (err) {
    console.error('Error rendering contact page:', err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load contact page',
    });
  }
}));

// Contact Form Submission (POST)
router.post('/contact', asyncHandler(async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      subject,
      message,
      tourId,
      numberOfPeople,
      budget,
      specialRequests,
    } = req.body;

    // Create contact submission
    const contact = new Contact({
      name,
      email,
      phone,
      subject,
      message,
      tourInterest: tourId || null,
      numberOfPeople: numberOfPeople || null,
      budget: budget || null,
      special_requests: specialRequests || null,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
      status: 'New',
      priority: 'Normal',
    });

    await contact.save();

    // Redirect with success message
    let i18n = await getTranslations();
    i18n = { ...defaultTranslations, ...i18n };
    
    res.render('contact-success', {
      title: 'Thank You - Vietnamese Mountain Tour',
      name,
      email,
      i18n,
    });
  } catch (err) {
    console.error('Error submitting contact form:', err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to submit contact form',
      error: err.message,
    });
  }
}));

// About Page
router.get('/about', asyncHandler(async (req, res) => {
  try {
    const language = req.query.lang || req.cookies?.language || 'en';
    let i18n = await getTranslations(language);
    i18n = { ...defaultTranslations, ...i18n };

    // Get statistics
    const stats = {
      totalTravelers: 5000,
      totalTours: 15,
      totalGuides: 50,
      rating: '9/10',
    };

    res.render('about', {
      title: 'About Us - Vietnamese Mountain Tour',
      stats,
      language,
      i18n,
      currentPage: 'about',
    });
  } catch (err) {
    console.error('Error rendering about page:', err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to load about page',
    });
  }
}));

// Search Tours (AJAX endpoint - returns partial)
router.get('/search', asyncHandler(async (req, res) => {
  try {
    const language = req.query.lang || req.cookies?.language || 'en';
    const query = req.query.q || '';
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    // Search in multiple fields
    const searchRegex = new RegExp(query, 'i');
    const tours = await Tour.find({
      $or: [
        { name: searchRegex },
        { description: searchRegex },
        { location: searchRegex },
        { highlights: searchRegex },
      ],
      isActive: true,
    })
      .skip(skip)
      .limit(limit);

    const total = await Tour.countDocuments({
      $or: [
        { name: searchRegex },
        { description: searchRegex },
        { location: searchRegex },
        { highlights: searchRegex },
      ],
      isActive: true,
    });

    let i18n = await getTranslations(language);
    i18n = { ...defaultTranslations, ...i18n };

    res.render('search-results', {
      title: 'Search Results',
      tours,
      query,
      language,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      total,
      i18n,
    });
  } catch (err) {
    console.error('Error searching tours:', err);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Failed to search tours',
    });
  }
}));

export default router;
