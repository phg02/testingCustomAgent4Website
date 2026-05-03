// Async handler to wrap async route handlers
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Response formatter
export const sendResponse = (res, statusCode, success, message, data = null) => {
  const response = {
    success,
    message,
  };

  if (data) {
    response.data = data;
  }

  return res.status(statusCode).json(response);
};

// Pagination helper
export const getPaginationParams = (req) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, parseInt(req.query.limit) || 10);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

// Query builder for filters
export const buildQuery = (filters = {}) => {
  const query = {};

  if (filters.location) {
    query.location = new RegExp(filters.location, 'i');
  }

  if (filters.difficulty) {
    query.difficulty = filters.difficulty;
  }

  if (filters.minPrice || filters.maxPrice) {
    query.price = {};
    if (filters.minPrice) query.price.$gte = parseFloat(filters.minPrice);
    if (filters.maxPrice) query.price.$lte = parseFloat(filters.maxPrice);
  }

  if (filters.isActive !== undefined) {
    query.isActive = filters.isActive === 'true';
  }

  return query;
};
