(() => {
  const form = document.getElementById('admin-login');
  if (!form) return;
  const msg = document.getElementById('msg');
  form.onsubmit = async (e) => {
    e.preventDefault();
    try {
      const d = await api('/auth/login', { method: 'POST', auth: false, body: Object.fromEntries(new FormData(form)) });
      if (d.user.role !== 'admin') return notice(msg, 'This account is not an administrator.', 'error');
      Auth.save(d);
      location.href = 'index.html';
    } catch (err) { notice(msg, err.message, 'error'); }
  };
})();
