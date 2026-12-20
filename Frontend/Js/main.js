const SITE_NAME = 'WikiClone';
const PROD_API = 'https://super-duper-space-potato-qvggqxq6w453475g-5000.app.github.dev/api';

const API = ['localhost', '127.0.0.1', ''].includes(location.hostname) ? 'http://localhost:5000/api' : PROD_API;
const ROOT = location.pathname.includes('/Admin/') ? '../' : '';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const qs = (k) => new URLSearchParams(location.search).get(k);
const slugify = (s) => String(s).toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
const fmtDate = (d) => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });

const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#eaecf0"/><text x="50%" y="50%" fill="#72777d" font-family="sans-serif" font-size="18" text-anchor="middle">No image</text></svg>');
const imgTag = (src, alt, cls = '') =>
  `<img src="${esc(src || PLACEHOLDER)}" alt="${esc(alt)}" class="${cls}" loading="lazy" onerror="this.onerror=null;this.src='${PLACEHOLDER}'">`;

async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('wk_token');
  if (auth && token) headers.Authorization = 'Bearer ' + token;
  let res;
  try {
    res = await fetch(API + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running and the API address in Js/main.js is correct.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong.');
  return data;
}

function notice(el, msg, type = '') {
  el.className = 'notice ' + type;
  el.textContent = msg;
  el.hidden = false;
}
