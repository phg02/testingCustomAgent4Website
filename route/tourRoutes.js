import express from 'express';
import {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
  searchTours,
  getToursByDifficulty,
  getToursByLocation,
  incrementBooking,
  getTourStats,
} from '../api/controllers/tourController.js';
import { validateTour, validate } from '../api/middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/', getAllTours);
router.get('/search', searchTours);
router.get('/stats', getTourStats);
router.get('/difficulty/:difficulty', getToursByDifficulty);
router.get('/location/:location', getToursByLocation);
router.get('/:id', getTourById);

// Admin routes (would need authentication middleware in production)
router.post('/', validateTour, validate, createTour);
router.put('/:id', validateTour, validate, updateTour);
router.delete('/:id', deleteTour);
router.patch('/:id/booking', incrementBooking);

export default router;
