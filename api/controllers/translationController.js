import Translation from '../models/Translation.js';
import { asyncHandler, sendResponse } from '../utils/helpers.js';

// Get all translations for a specific language
export const getTranslationsByLanguage = asyncHandler(async (req, res) => {
  const { language } = req.params;
  const { category } = req.query;

  const validLanguages = ['en', 'vi', 'es', 'fr', 'de', 'ja', 'zh'];
  if (!validLanguages.includes(language.toLowerCase())) {
    return sendResponse(res, 400, false, `Invalid language. Must be one of: ${validLanguages.join(', ')}`);
  }

  const query = { language: language.toLowerCase(), isActive: true };
  if (category) query.category = category;

  const translations = await Translation.find(query);

  // Format as key-value pairs for frontend
  const formattedTranslations = {};
  translations.forEach(t => {
    formattedTranslations[t.key] = t.value;
  });

  return sendResponse(res, 200, true, 'Translations retrieved successfully', {
    language: language.toLowerCase(),
    translations: formattedTranslations,
  });
});

// Get translations by category and language
export const getTranslationsByCategory = asyncHandler(async (req, res) => {
  const { language, category } = req.params;

  const validLanguages = ['en', 'vi', 'es', 'fr', 'de', 'ja', 'zh'];
  const validCategories = ['navigation', 'hero', 'tours', 'contact', 'footer', 'common'];

  if (!validLanguages.includes(language.toLowerCase())) {
    return sendResponse(res, 400, false, `Invalid language. Must be one of: ${validLanguages.join(', ')}`);
  }

  if (!validCategories.includes(category.toLowerCase())) {
    return sendResponse(res, 400, false, `Invalid category. Must be one of: ${validCategories.join(', ')}`);
  }

  const translations = await Translation.find({
    language: language.toLowerCase(),
    category: category.toLowerCase(),
    isActive: true,
  });

  const formattedTranslations = {};
  translations.forEach(t => {
    formattedTranslations[t.key] = t.value;
  });

  return sendResponse(res, 200, true, 'Translations retrieved successfully', {
    language: language.toLowerCase(),
    category: category.toLowerCase(),
    translations: formattedTranslations,
  });
});

// Create or update a translation (admin only)
export const upsertTranslation = asyncHandler(async (req, res) => {
  const { language, key, value, category = 'common' } = req.body;

  if (!language || !key || !value) {
    return sendResponse(res, 400, false, 'Language, key, and value are required');
  }

  const translation = await Translation.findOneAndUpdate(
    { language: language.toLowerCase(), key },
    {
      language: language.toLowerCase(),
      key,
      value,
      category,
      isActive: true,
    },
    { upsert: true, new: true, runValidators: true }
  );

  return sendResponse(res, 201, true, 'Translation saved successfully', { translation });
});

// Bulk create translations (admin only)
export const bulkCreateTranslations = asyncHandler(async (req, res) => {
  const { language, translations, category = 'common' } = req.body;

  if (!language || !Array.isArray(translations) || translations.length === 0) {
    return sendResponse(res, 400, false, 'Language and translations array are required');
  }

  const translationDocs = translations.map(t => ({
    language: language.toLowerCase(),
    key: t.key,
    value: t.value,
    category: t.category || category,
    isActive: true,
  }));

  const inserted = await Translation.insertMany(translationDocs, { ordered: false })
    .catch((err) => {
      // Handle duplicate key errors gracefully
      if (err.code === 11000) {
        return sendResponse(res, 400, false, 'Some translations already exist');
      }
      throw err;
    });

  return sendResponse(res, 201, true, `${inserted.length} translations created successfully`, {
    count: inserted.length,
  });
});

// Delete a translation (admin only)
export const deleteTranslation = asyncHandler(async (req, res) => {
  const { language, key } = req.params;

  const translation = await Translation.findOneAndDelete({
    language: language.toLowerCase(),
    key,
  });

  if (!translation) {
    return sendResponse(res, 404, false, 'Translation not found');
  }

  return sendResponse(res, 200, true, 'Translation deleted successfully');
});

// Get all available languages
export const getAvailableLanguages = asyncHandler(async (req, res) => {
  const languages = await Translation.distinct('language', { isActive: true });

  return sendResponse(res, 200, true, 'Languages retrieved successfully', {
    languages: languages.sort(),
  });
});

// Deactivate translations for a language
export const deactivateLanguage = asyncHandler(async (req, res) => {
  const { language } = req.params;

  const result = await Translation.updateMany(
    { language: language.toLowerCase() },
    { isActive: false }
  );

  return sendResponse(res, 200, true, `${result.modifiedCount} translations deactivated`, {
    language: language.toLowerCase(),
    deactivatedCount: result.modifiedCount,
  });
});

// Reactivate translations for a language
export const reactivateLanguage = asyncHandler(async (req, res) => {
  const { language } = req.params;

  const result = await Translation.updateMany(
    { language: language.toLowerCase() },
    { isActive: true }
  );

  return sendResponse(res, 200, true, `${result.modifiedCount} translations reactivated`, {
    language: language.toLowerCase(),
    reactivatedCount: result.modifiedCount,
  });
});
