(() => {
  const random = document.getElementById('wk-random');
  if (random) random.onclick = async (e) => {
    e.preventDefault();
    try {
      const { slug } = await api('/articles/random', { auth: false });
      location.href = ROOT + 'article.html?title=' + encodeURIComponent(slug);
    } catch (err) { alert(err.message); }
  };

  const form = document.getElementById('wk-search');
  if (!form) return;
  const input = form.elements.q, box = document.getElementById('wk-suggest');
  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    const v = input.value.trim();
    if (v.length < 2) { box.hidden = true; return; }
    timer = setTimeout(async () => {
      try {
        const r = (await api('/articles?search=' + encodeURIComponent(v), { auth: false })).slice(0, 6);
        box.innerHTML = r.map((a) => `<a href="${ROOT}article.html?title=${encodeURIComponent(a.slug)}">${esc(a.title)}</a>`).join('') || '<span>No matching articles</span>';
        box.hidden = false;
      } catch { box.hidden = true; }
    }, 250);
  });
  document.addEventListener('click', (e) => { if (!form.contains(e.target)) box.hidden = true; });
})();
