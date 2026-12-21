import { fallbackCars, filterCarsLocal } from '../data/carsFallback';

const ENV_API_URL = process.env.REACT_APP_API_URL || '';
const LOCAL_API_URL = 'http://localhost:5000/api';

function isLocalhostHost() {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

function getApiBaseUrl() {
  if (ENV_API_URL) {
    return ENV_API_URL.replace(/\/$/, '');
  }
  return isLocalhostHost() ? LOCAL_API_URL : '';
}

function shouldSkipRemoteCall() {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return true;
  if (
    typeof window !== 'undefined' &&
    window.location.protocol === 'https:' &&
    baseUrl.startsWith('http://')
  ) {
    return true;
  }
  return false;
}

async function request(endpoint, options = {}) {
  if (shouldSkipRemoteCall()) {
    throw new Error('Remote API is not configured for this environment.');
  }

  const baseUrl = getApiBaseUrl();
  const response = await fetch(`${baseUrl}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(function () { return {}; });

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export function getHealth() {
  return request('/health');
}

export async function getCars(category, options = {}) {
  const params = new URLSearchParams();
  let searchTerm = '';
  let includeAll = false;

  if (category && category.toLowerCase() !== 'all') {
    params.set('category', category);
  }
  if (typeof options === 'string' && options.trim()) {
    searchTerm = options.trim();
    params.set('search', searchTerm);
  } else if (options && typeof options === 'object') {
    if (options.search && options.search.trim()) {
      searchTerm = options.search.trim();
      params.set('search', searchTerm);
    }
    if (options.includeAll) {
      includeAll = true;
      params.set('includeAll', 'true');
    }
  }

  const query = params.toString() ? `?${params.toString()}` : '';

  try {
    return await request(`/cars${query}`);
  } catch {
    return filterCarsLocal(category, searchTerm, includeAll);
  }
}

export function searchCars(searchTerm) {
  return getCars('all', { search: searchTerm, includeAll: true });
}

export async function getCarById(id) {
  try {
    return await request(`/cars/${encodeURIComponent(id)}`);
  } catch {
    const match = fallbackCars.find(function (car) {
      return String(car.id) === String(id) || car.slug === String(id).toLowerCase();
    });
    if (match) return match;
    throw new Error('Car not found');
  }
}

export function createBooking(bookingData) {
  return request('/bookings', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  });
}

export function submitContact(contactData) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(contactData),
  });
}

export function getReviews() {
  return request('/reviews');
}

export function getFaqs() {
  return request('/faqs');
}

export function getBlogs(params = {}) {
  const searchParams = new URLSearchParams();
  if (params.category && params.category.toLowerCase() !== 'all') {
    searchParams.set('category', params.category);
  }
  if (params.search && params.search.trim()) {
    searchParams.set('search', params.search.trim());
  }
  const query = searchParams.toString() ? `?${searchParams.toString()}` : '';
  return request(`/blogs${query}`);
}

export function getBlogById(id) {
  return request(`/blogs/${encodeURIComponent(id)}`);
}

export function getAboutInfo() {
  return request('/about');
}

export function loginUser(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function registerUser(userData) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

export function subscribeNewsletter(email) {
  return request('/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
