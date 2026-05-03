import express from 'express';
import {
  getTranslationsByLanguage,
  getTranslationsByCategory,
  upsertTranslation,
  bulkCreateTranslations,
  deleteTranslation,
  getAvailableLanguages,
  deactivateLanguage,
  reactivateLanguage,
} from '../api/controllers/translationController.js';
import { validateTranslation, validate } from '../api/middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/languages', getAvailableLanguages);
router.get('/:language', getTranslationsByLanguage);
router.get('/:language/:category', getTranslationsByCategory);

// Admin routes (would need authentication middleware in production)
router.post('/', validateTranslation, validate, upsertTranslation);
router.post('/bulk', bulkCreateTranslations);
router.delete('/:language/:key', deleteTranslation);
router.patch('/:language/deactivate', deactivateLanguage);
router.patch('/:language/reactivate', reactivateLanguage);

export default router;
