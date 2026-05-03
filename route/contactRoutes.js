import express from 'express';
import {
  createContact,
  getAllContacts,
  getContactById,
  updateContactStatus,
  respondToContact,
  getContactStats,
  deleteContact,
  searchContacts,
} from '../api/controllers/contactController.js';
import { validateContact, validate } from '../api/middleware/validation.js';

const router = express.Router();

// Public route
router.post('/', validateContact, validate, createContact);

// Admin routes (would need authentication middleware in production)
router.get('/', getAllContacts);
router.get('/search', searchContacts);
router.get('/stats', getContactStats);
router.get('/:id', getContactById);
router.patch('/:id/status', updateContactStatus);
router.patch('/:id/respond', respondToContact);
router.delete('/:id', deleteContact);

export default router;
