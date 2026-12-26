import { fallbackCars, filterCarsLocal } from '../data/carsFallback';

const ENV_API_URL = process.env.REACT_APP_API_URL || '';
const LOCAL_API_URL = 'http://localhost:5000/api';

function isLocalhostHost() {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

export function getApiBaseUrl() {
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
  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const headers = isFormData
    ? { ...(options.headers || {}) }
    : { 'Content-Type': 'application/json', ...(options.headers || {}) };

  const response = await fetch(`${baseUrl}${endpoint}`, {
    credentials: 'include',
    ...options,
    headers,
  });

  const data = await response.json().catch(function () { return {}; });

  if (!response.ok) {
    const err = new Error(data.message || `Request failed with status ${response.status}`);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

export function getHealth() {
  return request('/health');
}

/* ============ AUTH ============ */
export function login(credentials) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function loginUser(credentials) {
  return login(credentials);
}

export function registerUser(userData) {
  return request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
}

export function verifyEmailOtp(payload) {
  return request('/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function resendEmailOtp(email) {
  return request('/auth/resend-otp', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function googleLogin(credential) {
  return request('/auth/google', {
    method: 'POST',
    body: JSON.stringify({ credential }),
  });
}

export function logout() {
  return request('/auth/logout', {
    method: 'POST',
  });
}

export function getCurrentSession() {
  return request('/auth/me');
}

export function getProfile() {
  return request('/auth/profile');
}

export function updateProfile(profileData) {
  return request('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  });
}

export function changePassword(passwordData) {
  return request('/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify(passwordData),
  });
}

export function uploadAvatar(file) {
  const formData = new FormData();
  formData.append('image', file);
  return request('/upload/avatar', {
    method: 'POST',
    body: formData,
  });
}

export function forgotPassword(email) {
  return request('/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function resetPassword(payload) {
  return request('/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/* ============ FILE UPLOAD ============ */
export function uploadImage(folder, file) {
  const formData = new FormData();
  formData.append('image', file);
  return request(`/upload/${encodeURIComponent(folder)}`, {
    method: 'POST',
    body: formData,
  });
}

/* ============ CARS ============ */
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

export function createCar(carData) {
  return request('/cars', {
    method: 'POST',
    body: JSON.stringify(carData),
  });
}

export function updateCar(id, carData) {
  return request(`/cars/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(carData),
  });
}

export function deleteCar(id) {
  return request(`/cars/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ============ ARTICLES / BLOG ============ */
export function getArticles(params = {}) {
  const searchParams = new URLSearchParams();
  if (params.category && params.category.toLowerCase() !== 'all') {
    searchParams.set('category', params.category);
  }
  if (params.search && params.search.trim()) {
    searchParams.set('search', params.search.trim());
  }
  const query = searchParams.toString() ? `?${searchParams.toString()}` : '';
  return request(`/articles${query}`);
}

export function getArticleById(id) {
  return request(`/articles/${encodeURIComponent(id)}`);
}

export function createArticle(articleData) {
  return request('/articles', {
    method: 'POST',
    body: JSON.stringify(articleData),
  });
}

export function updateArticle(id, articleData) {
  return request(`/articles/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(articleData),
  });
}

export function deleteArticle(id) {
  return request(`/articles/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

export function getBlogs(params = {}) {
  return getArticles(params);
}

export function getBlogById(id) {
  return getArticleById(id);
}

/* ============ BOOKINGS ============ */
export function getBookings() {
  return request('/bookings');
}

export function getMyBookings() {
  return request('/bookings/my');
}

export function createBooking(bookingData) {
  return request('/bookings', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  });
}

export function updateBookingStatus(id, status) {
  return request(`/bookings/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function deleteBooking(id) {
  return request(`/bookings/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ============ REVIEWS ============ */
export function getReviews() {
  return request('/reviews');
}

export function createReview(reviewData) {
  return request('/reviews', {
    method: 'POST',
    body: JSON.stringify(reviewData),
  });
}

export function updateReview(id, reviewData) {
  return request(`/reviews/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(reviewData),
  });
}

export function deleteReview(id) {
  return request(`/reviews/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ============ FAQS ============ */
export function getFaqs() {
  return request('/faqs');
}

export function createFaq(faqData) {
  return request('/faqs', {
    method: 'POST',
    body: JSON.stringify(faqData),
  });
}

export function updateFaq(id, faqData) {
  return request(`/faqs/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(faqData),
  });
}

export function deleteFaq(id) {
  return request(`/faqs/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ============ MESSAGES / CONTACT ============ */
export function submitContact(contactData) {
  return request('/messages', {
    method: 'POST',
    body: JSON.stringify(contactData),
  });
}

export function getMessages() {
  return request('/messages');
}

export function deleteMessage(id) {
  return request(`/messages/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}

/* ============ USERS & SITE CONTENT & STATS ============ */
export function getUsers() {
  return request('/users');
}

export function updateUserByAdmin(id, userData) {
  return request(`/users/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
}

export function updateAdminProfile(profileData) {
  return request('/auth/admin-profile', {
    method: 'PUT',
    body: JSON.stringify(profileData),
  });
}

export function getSiteContent() {
  return request('/site-content');
}

export function updateSiteContent(contentData) {
  return request('/site-content', {
    method: 'PUT',
    body: JSON.stringify(contentData),
  });
}

export function getAboutInfo() {
  return request('/about');
}

export function getAdminStats() {
  return request('/admin/stats');
}

export function subscribeNewsletter(email) {
  return request('/newsletter', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
