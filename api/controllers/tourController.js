import Tour from '../models/Tour.js';
import { asyncHandler, sendResponse, getPaginationParams, buildQuery } from '../utils/helpers.js';

// Get all tours with filtering and pagination
export const getAllTours = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPaginationParams(req);
  const filters = {
    location: req.query.location,
    difficulty: req.query.difficulty,
    minPrice: req.query.minPrice,
    maxPrice: req.query.maxPrice,
    isActive: req.query.isActive,
  };

  const query = buildQuery(filters);
  query.isActive = true; // Only return active tours

  const total = await Tour.countDocuments(query);
  const tours = await Tour.find(query)
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);

  return sendResponse(res, 200, true, 'Tours retrieved successfully', {
    tours,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

// Get a single tour by ID
export const getTourById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const tour = await Tour.findById(id);

  if (!tour) {
    return sendResponse(res, 404, false, 'Tour not found');
  }

  return sendResponse(res, 200, true, 'Tour retrieved successfully', { tour });
});

// Create a new tour (admin only)
export const createTour = asyncHandler(async (req, res) => {
  const tourData = {
    ...req.body,
    bookingsCount: 0,
  };

  const tour = await Tour.create(tourData);

  return sendResponse(res, 201, true, 'Tour created successfully', { tour });
});

// Update a tour (admin only)
export const updateTour = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;

  const tour = await Tour.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!tour) {
    return sendResponse(res, 404, false, 'Tour not found');
  }

  return sendResponse(res, 200, true, 'Tour updated successfully', { tour });
});

// Delete a tour (admin only)
export const deleteTour = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const tour = await Tour.findByIdAndDelete(id);

  if (!tour) {
    return sendResponse(res, 404, false, 'Tour not found');
  }

  return sendResponse(res, 200, true, 'Tour deleted successfully', { tour });
});

// Search tours
export const searchTours = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return sendResponse(res, 400, false, 'Search query is required');
  }

  const searchRegex = new RegExp(q, 'i');
  const tours = await Tour.find({
    isActive: true,
    $or: [
      { name: searchRegex },
      { description: searchRegex },
      { location: searchRegex },
      { highlights: searchRegex },
    ],
  })
    .limit(10);

  return sendResponse(res, 200, true, 'Search completed successfully', { tours });
});

// Get tours by difficulty
export const getToursByDifficulty = asyncHandler(async (req, res) => {
  const { difficulty } = req.params;
  const { page, limit, skip } = getPaginationParams(req);

  const validDifficulties = ['Easy', 'Moderate', 'Challenging'];
  if (!validDifficulties.includes(difficulty)) {
    return sendResponse(res, 400, false, `Invalid difficulty. Must be one of: ${validDifficulties.join(', ')}`);
  }

  const total = await Tour.countDocuments({ difficulty, isActive: true });
  const tours = await Tour.find({ difficulty, isActive: true })
    .limit(limit)
    .skip(skip);

  return sendResponse(res, 200, true, 'Tours retrieved successfully', {
    tours,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

// Get tours by location
export const getToursByLocation = asyncHandler(async (req, res) => {
  const { location } = req.params;
  const { page, limit, skip } = getPaginationParams(req);

  const total = await Tour.countDocuments({
    location: new RegExp(location, 'i'),
    isActive: true,
  });

  const tours = await Tour.find({
    location: new RegExp(location, 'i'),
    isActive: true,
  })
    .limit(limit)
    .skip(skip);

  return sendResponse(res, 200, true, 'Tours retrieved successfully', {
    tours,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

// Increment bookings count
export const incrementBooking = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { count = 1 } = req.body;

  const tour = await Tour.findById(id);

  if (!tour) {
    return sendResponse(res, 404, false, 'Tour not found');
  }

  if (tour.bookingsCount + count > tour.maxBookings) {
    return sendResponse(res, 400, false, 'Tour is fully booked');
  }

  tour.bookingsCount += count;
  await tour.save();

  return sendResponse(res, 200, true, 'Booking incremented successfully', { tour });
});

// Get tour statistics
export const getTourStats = asyncHandler(async (req, res) => {
  const stats = await Tour.aggregate([
    { $match: { isActive: true } },
    {
      $group: {
        _id: '$difficulty',
        count: { $sum: 1 },
        avgPrice: { $avg: '$price' },
        maxPrice: { $max: '$price' },
        minPrice: { $min: '$price' },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const totalTours = await Tour.countDocuments({ isActive: true });
  const totalBookings = await Tour.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: null, total: { $sum: '$bookingsCount' } } },
  ]);

  return sendResponse(res, 200, true, 'Statistics retrieved successfully', {
    totalTours,
    totalBookings: totalBookings[0]?.total || 0,
    byDifficulty: stats,
  });
});
