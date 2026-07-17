const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export async function api(path, options = {}) {
  const token = localStorage.getItem('tailor_token');
  const headers = options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  const response = await fetch(API_BASE + path, { ...options, headers: { ...headers, ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || 'Request failed.');
  return data;
}

export function whatsappUrl(message = 'Hello, I would like to ask about a custom tailoring order.') {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '94770000000';
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
}