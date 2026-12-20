(() => {
  const el = document.getElementById('wk-personal');
  if (!el) return;
  const u = Auth.token() ? Auth.user() : null;
  el.innerHTML = u
    ? `<a href="${ROOT}Admin/index.html">${esc(u.name)}</a><a href="#" id="wk-logout">Log out</a>`
    : `<a href="${ROOT}Admin/login.html">Log in</a>`;
  const out = document.getElementById('wk-logout');
  if (out) out.onclick = (e) => { e.preventDefault(); Auth.logout(); };
})();
