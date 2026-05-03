import { body, validationResult } from 'express-validator';

// Validation middleware wrapper
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg,
      })),
    });
  }
  next();
};

// Tour validation rules
export const validateTour = [
  body('name')
    .trim()
    .notEmpty().withMessage('Tour name is required')
    .isLength({ min: 3, max: 100 }).withMessage('Name must be 3-100 characters'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
  body('location')
    .trim()
    .notEmpty().withMessage('Location is required'),
  body('price')
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('difficulty')
    .optional()
    .isIn(['Easy', 'Moderate', 'Challenging']).withMessage('Invalid difficulty level'),
];

// Contact validation rules
export const validateContact = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be 2-50 characters'),
  body('email')
    .trim()
    .isEmail().withMessage('Please provide a valid email address'),
  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
    .isLength({ max: 100 }).withMessage('Subject cannot exceed 100 characters'),
  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 2000 }).withMessage('Message must be 10-2000 characters'),
  body('phone')
    .optional()
    .trim()
    .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/)
    .withMessage('Please provide a valid phone number'),
  body('numberOfPeople')
    .optional()
    .isInt({ min: 1 }).withMessage('Number of people must be at least 1'),
];

// Translation validation rules
export const validateTranslation = [
  body('language')
    .trim()
    .notEmpty().withMessage('Language is required')
    .isIn(['en', 'vi', 'es', 'fr', 'de', 'ja', 'zh']).withMessage('Invalid language code'),
  body('key')
    .trim()
    .notEmpty().withMessage('Translation key is required'),
  body('value')
    .trim()
    .notEmpty().withMessage('Translation value is required'),
  body('category')
    .optional()
    .isIn(['navigation', 'hero', 'tours', 'contact', 'footer', 'common'])
    .withMessage('Invalid category'),
];
