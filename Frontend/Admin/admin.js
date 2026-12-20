const Admin = {
  guard() {
    const u = Auth.user();
    if (!Auth.token() || !u || u.role !== 'admin') { location.href = 'login.html'; return false; }
    return true;
  },
};

(async () => {
  const el = document.getElementById('stats');
  if (!el || !Admin.guard()) return;
  try {
    const [list, cats] = await Promise.all([api('/articles'), api('/articles/categories')]);
    el.innerHTML = `<table class="wikitable">
      <tr><th>Articles</th><td>${list.length}</td></tr>
      <tr><th>Featured</th><td>${list.filter((a) => a.featured).length}</td></tr>
      <tr><th>Categories</th><td>${cats.length}</td></tr>
      <tr><th>Total page views</th><td>${list.reduce((s, a) => s + (a.views || 0), 0).toLocaleString()}</td></tr></table>`;
  } catch (e) { el.innerHTML = `<div class="notice error">${esc(e.message)}</div>`; }
})();
