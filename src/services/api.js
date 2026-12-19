const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }

  return data;
}

export function getHealth() {
  return request('/health');
}

export function getCars(category, options = {}) {
  const params = new URLSearchParams();
  if (category && category.toLowerCase() !== 'all') {
    params.set('category', category);
  }
  if (typeof options === 'string' && options.trim()) {
    params.set('search', options.trim());
  } else if (options && typeof options === 'object') {
    if (options.search && options.search.trim()) {
      params.set('search', options.search.trim());
    }
    if (options.includeAll) {
      params.set('includeAll', 'true');
    }
  }
  const query = params.toString() ? `?${params.toString()}` : '';
  return request(`/cars${query}`);
}

export function searchCars(searchTerm) {
  return getCars('all', { search: searchTerm, includeAll: true });
}

export function getCarById(id) {
  return request(`/cars/${encodeURIComponent(id)}`);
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
