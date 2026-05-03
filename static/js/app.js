// Vietnamese Mountain Tour - Main Application Script

// ===== Configuration =====
const API_BASE_URL = 'http://localhost:5000/api';
const DEFAULT_LANGUAGE = 'en';
let currentLanguage = localStorage.getItem('language') || DEFAULT_LANGUAGE;
let tours = [];
let translations = {};

// ===== Initialize Application =====
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
  setupEventListeners();
  setActiveNavigation();
});

async function initializeApp() {
  console.log('Initializing application...');
  
  // Load translations
  await loadTranslations(currentLanguage);
  
  // Load tours if on tours page
  if (document.getElementById('tours-grid')) {
    await loadTours();
  }
  
  // Setup mobile menu
  setupMobileMenu();
  
  console.log('Application initialized');
}

// ===== API Functions =====
async function fetchFromAPI(endpoint) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`API Error: ${endpoint}`, error);
    showAlert('Error loading data. Please try again.', 'error');
    return null;
  }
}

async function postToAPI(endpoint, data) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`API Error: ${endpoint}`, error);
    return null;
  }
}

// ===== Translation Functions =====
async function loadTranslations(language) {
  const data = await fetchFromAPI(`/translations/${language}`);
  if (data && data.success) {
    translations = data.data.translations;
    applyTranslations();
  }
}

function t(key) {
  return translations[key] || key;
}

function applyTranslations() {
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
      if (element.type === 'button' || element.type === 'submit') {
        element.value = t(key);
      } else {
        element.placeholder = t(key);
      }
    } else {
      element.textContent = t(key);
    }
  });
}

function changeLanguage(language) {
  currentLanguage = language;
  localStorage.setItem('language', language);
  loadTranslations(language);
  updateLanguageSwitcher();
}

function updateLanguageSwitcher() {
  document.querySelectorAll('.language-switcher a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-lang') === currentLanguage) {
      link.classList.add('active');
    }
  });
}

// ===== Tours Functions =====
async function loadTours(filters = {}) {
  showLoadingSpinner('tours-grid');
  
  let url = '/tours';
  const params = new URLSearchParams();
  
  if (filters.difficulty) params.append('difficulty', filters.difficulty);
  if (filters.location) params.append('location', filters.location);
  if (filters.minPrice) params.append('minPrice', filters.minPrice);
  if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
  if (filters.page) params.append('page', filters.page);
  if (filters.limit) params.append('limit', filters.limit);
  
  if (params.toString()) url += `?${params.toString()}`;
  
  const data = await fetchFromAPI(url);
  if (data && data.success) {
    tours = data.data.tours;
    renderTours(tours);
    renderPagination(data.data.pagination);
  }
}

function renderTours(tourList) {
  const container = document.getElementById('tours-grid');
  if (!container) return;
  
  if (tourList.length === 0) {
    container.innerHTML = '<div class="col-12"><p class="text-center text-muted">No tours found. Try adjusting your filters.</p></div>';
    return;
  }
  
  container.innerHTML = tourList.map(tour => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card tour-card">
        <div class="card-header" style="background-image: linear-gradient(rgba(45, 80, 22, 0.7), rgba(45, 80, 22, 0.7)), url('${tour.image?.url || '/static/images/tour-default.jpg'}'); background-size: cover; background-position: center; height: 200px;">
          <div style="height: 100%; display: flex; flex-direction: column; justify-content: flex-end; padding: var(--spacing-md);">
            <h3 style="margin: 0; text-shadow: 1px 1px 3px rgba(0,0,0,0.5);">${tour.name}</h3>
            <p style="margin: var(--spacing-sm) 0 0; text-shadow: 1px 1px 2px rgba(0,0,0,0.5);">📍 ${tour.location}</p>
          </div>
        </div>
        <div class="card-body">
          <p class="text-muted">${tour.shortDescription || tour.description.substring(0, 100)}...</p>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-sm); margin: var(--spacing-md) 0;">
            <div>
              <span class="badge badge-green">${tour.difficulty}</span>
            </div>
            <div>
              <span class="text-success" style="font-weight: 600;">💰 $${tour.price.toFixed(2)}</span>
            </div>
          </div>
          <div style="display: flex; gap: var(--spacing-sm); margin-top: var(--spacing-md);">
            <span style="font-size: var(--font-size-sm);">⏱️ ${tour.duration.days} days</span>
            <span style="font-size: var(--font-size-sm);">👥 ${tour.groupSize.min}-${tour.groupSize.max}</span>
          </div>
          ${tour.rating > 0 ? `
            <div style="margin-top: var(--spacing-sm);">
              <span style="color: #ff9800;">⭐ ${tour.rating.toFixed(1)}</span>
              <span class="text-muted"> (${tour.reviews} ${tour.reviews === 1 ? 'review' : 'reviews'})</span>
            </div>
          ` : ''}
        </div>
        <div class="card-footer">
          <a href="/pages/tour-detail.html?id=${tour._id}" class="btn btn-primary btn-sm">View Details</a>
          <a href="/pages/contact.html?tour=${tour._id}" class="btn btn-secondary btn-sm">Book Now</a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderPagination(pagination) {
  const container = document.getElementById('pagination');
  if (!container) return;
  
  const maxPages = 5;
  let startPage = Math.max(1, pagination.page - Math.floor(maxPages / 2));
  let endPage = Math.min(pagination.pages, startPage + maxPages - 1);
  
  if (endPage - startPage + 1 < maxPages) {
    startPage = Math.max(1, endPage - maxPages + 1);
  }
  
  let html = '<div class="pagination">';
  
  if (pagination.page > 1) {
    html += `<a href="#" onclick="loadTours({page: 1})" class="btn btn-sm">« First</a>`;
    html += `<a href="#" onclick="loadTours({page: ${pagination.page - 1}})" class="btn btn-sm">‹ Prev</a>`;
  }
  
  for (let i = startPage; i <= endPage; i++) {
    if (i === pagination.page) {
      html += `<span class="btn btn-sm" style="background: var(--primary-green); color: white;">${i}</span>`;
    } else {
      html += `<a href="#" onclick="loadTours({page: ${i}})" class="btn btn-sm">${i}</a>`;
    }
  }
  
  if (pagination.page < pagination.pages) {
    html += `<a href="#" onclick="loadTours({page: ${pagination.page + 1}})" class="btn btn-sm">Next ›</a>`;
    html += `<a href="#" onclick="loadTours({page: ${pagination.pages}})" class="btn btn-sm">Last »</a>`;
  }
  
  html += '</div>';
  container.innerHTML = html;
}

// ===== Get Tour Details =====
async function getTourDetail(tourId) {
  const data = await fetchFromAPI(`/tours/${tourId}`);
  return data && data.success ? data.data.tour : null;
}

// ===== Contact Form Functions =====
async function submitContactForm(formData) {
  const result = await postToAPI('/contact', formData);
  
  if (result && result.success) {
    showAlert('Thank you! We will contact you soon.', 'success');
    document.getElementById('contact-form')?.reset();
    return true;
  } else {
    showAlert('Error submitting form. Please try again.', 'error');
    return false;
  }
}

// ===== UI Helper Functions =====
function showAlert(message, type = 'info') {
  const alertContainer = document.getElementById('alert-container');
  if (!alertContainer) {
    console.warn('Alert container not found');
    return;
  }
  
  const alertId = 'alert-' + Date.now();
  const alertHTML = `
    <div id="${alertId}" class="alert alert-${type}">
      <span>${message}</span>
      <button onclick="this.parentElement.remove()" style="background: none; border: none; color: inherit; cursor: pointer; font-size: 1.2rem;">×</button>
    </div>
  `;
  
  alertContainer.insertAdjacentHTML('beforeend', alertHTML);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    const alert = document.getElementById(alertId);
    if (alert) alert.remove();
  }, 5000);
}

function showLoadingSpinner(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.innerHTML = '<div class="text-center" style="padding: 2rem;"><div class="loading" style="margin: 0 auto;"></div></div>';
  }
}

function setActiveNavigation() {
  const currentPath = window.location.pathname;
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href)) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ===== Mobile Menu =====
function setupMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('nav');
  
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('mobile-active');
    });
    
    // Close menu on nav link click
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('mobile-active');
      });
    });
  }
}

// ===== Event Listeners Setup =====
function setupEventListeners() {
  // Contact form submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      // Parse JSON fields if present
      if (data.tourInterest) {
        data.tourInterest = data.tourInterest;
      }
      if (data.numberOfPeople) {
        data.numberOfPeople = parseInt(data.numberOfPeople);
      }
      
      await submitContactForm(data);
    });
  }
  
  // Tour filters
  const filterForm = document.getElementById('filter-form');
  if (filterForm) {
    filterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const filters = new FormData(filterForm);
      const filterObj = Object.fromEntries(filters);
      loadTours(filterObj);
    });
  }
  
  // Language switcher
  document.querySelectorAll('[data-lang]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = link.getAttribute('data-lang');
      changeLanguage(lang);
    });
  });
}

// ===== Search Functionality =====
async function searchTours(query) {
  if (query.length < 2) return;
  
  const data = await fetchFromAPI(`/tours/search?q=${encodeURIComponent(query)}`);
  if (data && data.success) {
    const results = data.data.tours;
    displaySearchResults(results);
  }
}

function displaySearchResults(results) {
  const resultsContainer = document.getElementById('search-results');
  if (!resultsContainer) return;
  
  if (results.length === 0) {
    resultsContainer.innerHTML = '<p class="text-muted">No results found</p>';
    return;
  }
  
  resultsContainer.innerHTML = results.map(tour => `
    <div class="search-result" style="padding: var(--spacing-sm); border-bottom: 1px solid var(--neutral-light);">
      <h4>${tour.name}</h4>
      <p class="text-muted">${tour.location} • ${tour.difficulty}</p>
      <a href="/pages/tour-detail.html?id=${tour._id}" class="btn btn-sm btn-primary">View Tour</a>
    </div>
  `).join('');
}

// ===== Utility Functions =====
function getURLParameter(param) {
  const searchParams = new URLSearchParams(window.location.search);
  return searchParams.get(param);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Export for use in other files
window.app = {
  t,
  changeLanguage,
  loadTours,
  getTourDetail,
  submitContactForm,
  searchTours,
  showAlert,
  getURLParameter,
};
