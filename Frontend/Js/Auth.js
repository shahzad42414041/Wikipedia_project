const Auth = {
  token: () => localStorage.getItem('wk_token'),
  user() { try { return JSON.parse(localStorage.getItem('wk_user')); } catch { return null; } },
  save(d) { localStorage.setItem('wk_token', d.token); localStorage.setItem('wk_user', JSON.stringify(d.user)); },
  logout() { localStorage.removeItem('wk_token'); localStorage.removeItem('wk_user'); location.href = ROOT + 'index.html'; },
};
