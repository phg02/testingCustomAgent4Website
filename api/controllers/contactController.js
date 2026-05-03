import Contact from '../models/Contact.js';
import { asyncHandler, sendResponse, getPaginationParams } from '../utils/helpers.js';

// Create a new contact submission
export const createContact = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    subject,
    message,
    tourInterest,
    preferredDates,
    numberOfPeople,
    budget,
    special_requests,
  } = req.body;

  const contactData = {
    name,
    email,
    phone,
    subject,
    message,
    tourInterest: tourInterest || null,
    preferredDates: preferredDates || null,
    numberOfPeople: numberOfPeople || null,
    budget,
    special_requests,
    ipAddress: req.ip,
    userAgent: req.get('user-agent'),
  };

  const contact = await Contact.create(contactData);

  return sendResponse(res, 201, true, 'Contact submission received successfully', {
    contact,
    message: 'We will get back to you soon!',
  });
});

// Get all contact submissions (admin only)
export const getAllContacts = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPaginationParams(req);
  const { status, priority } = req.query;

  const query = {};
  if (status) query.status = status;
  if (priority) query.priority = priority;

  const total = await Contact.countDocuments(query);
  const contacts = await Contact.find(query)
    .populate('tourInterest', 'name location')
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(skip);

  return sendResponse(res, 200, true, 'Contacts retrieved successfully', {
    contacts,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  });
});

// Get a single contact by ID (admin only)
export const getContactById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const contact = await Contact.findById(id).populate('tourInterest', 'name location');

  if (!contact) {
    return sendResponse(res, 404, false, 'Contact not found');
  }

  return sendResponse(res, 200, true, 'Contact retrieved successfully', { contact });
});

// Update contact status (admin only)
export const updateContactStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status, priority } = req.body;

  if (status && !['New', 'Reviewed', 'Responded', 'Archived'].includes(status)) {
    return sendResponse(res, 400, false, 'Invalid status');
  }

  if (priority && !['Low', 'Normal', 'High'].includes(priority)) {
    return sendResponse(res, 400, false, 'Invalid priority');
  }

  const updateData = {};
  if (status) updateData.status = status;
  if (priority) updateData.priority = priority;

  const contact = await Contact.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!contact) {
    return sendResponse(res, 404, false, 'Contact not found');
  }

  return sendResponse(res, 200, true, 'Contact status updated successfully', { contact });
});

// Add response to contact (admin only)
export const respondToContact = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { message, adminId } = req.body;

  if (!message) {
    return sendResponse(res, 400, false, 'Response message is required');
  }

  const contact = await Contact.findByIdAndUpdate(
    id,
    {
      status: 'Responded',
      response: {
        repliedBy: adminId,
        repliedAt: new Date(),
        message,
      },
    },
    { new: true, runValidators: true }
  );

  if (!contact) {
    return sendResponse(res, 404, false, 'Contact not found');
  }

  return sendResponse(res, 200, true, 'Response sent successfully', { contact });
});

// Get contact statistics (admin only)
export const getContactStats = asyncHandler(async (req, res) => {
  const stats = await Contact.aggregate([
    {
      $facet: {
        byStatus: [
          { $group: { _id: '$status', count: { $sum: 1 } } },
        ],
        byPriority: [
          { $group: { _id: '$priority', count: { $sum: 1 } } },
        ],
        recent: [
          { $sort: { createdAt: -1 } },
          { $limit: 5 },
          { $project: { name: 1, email: 1, subject: 1, createdAt: 1, status: 1 } },
        ],
      },
    },
  ]);

  const total = await Contact.countDocuments();

  return sendResponse(res, 200, true, 'Statistics retrieved successfully', {
    total,
    ...stats[0],
  });
});

// Delete a contact (admin only)
export const deleteContact = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const contact = await Contact.findByIdAndDelete(id);

  if (!contact) {
    return sendResponse(res, 404, false, 'Contact not found');
  }

  return sendResponse(res, 200, true, 'Contact deleted successfully', { contact });
});

// Search contacts by email or name (admin only)
export const searchContacts = asyncHandler(async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return sendResponse(res, 400, false, 'Search query is required');
  }

  const searchRegex = new RegExp(q, 'i');
  const contacts = await Contact.find({
    $or: [
      { name: searchRegex },
      { email: searchRegex },
      { subject: searchRegex },
    ],
  })
    .populate('tourInterest', 'name')
    .limit(20);

  return sendResponse(res, 200, true, 'Search completed successfully', { contacts });
});
