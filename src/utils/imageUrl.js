const ENV_API_URL = process.env.REACT_APP_API_URL || '';

function getBackendOrigin() {
  if (ENV_API_URL) {
    return ENV_API_URL.replace(/\/api\/?$/, '').replace(/\/$/, '');
  }
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return 'http://localhost:5000';
    }
  }
  return '';
}

export function resolveMediaUrl(value, localMap, fallback) {
  if (!value || typeof value !== 'string') return fallback;
  const trimmed = value.trim().replace(/\\/g, '/');
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  if (trimmed.startsWith('/uploads/')) {
    const origin = getBackendOrigin();
    return origin ? `${origin}${trimmed}` : trimmed;
  }
  if (localMap && localMap[trimmed]) {
    return localMap[trimmed];
  }
  return fallback;
}
