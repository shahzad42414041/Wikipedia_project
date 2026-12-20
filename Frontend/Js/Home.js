(async () => {
  const feat = document.getElementById('featured');
  if (!feat) return;
  const ids = ['featured', 'recent', 'cats'];
  try {
    const [f, recent, cats, titles] = await Promise.all(
      ['/articles/featured', '/articles/recent', '/articles/categories', '/articles/titles'].map((p) => api(p, { auth: false })));
    const known = new Set(titles.map((t) => t.slug));
    document.getElementById('stat').innerHTML =
      `<b>${titles.length}</b> ${titles.length === 1 ? 'article' : 'articles'} in <b>${cats.length}</b> ${cats.length === 1 ? 'category' : 'categories'}`;
    feat.innerHTML = f
      ? `<div class="feat">${f.image ? imgTag(f.image, f.title) : ''}<div>${Wiki.render(f.summary, known).html}<p><b><a href="article.html?title=${encodeURIComponent(f.slug)}">Read the full article…</a></b></p></div></div>`
      : 'No articles yet. An administrator can create the first one.';
    document.getElementById('recent').innerHTML = recent.length
      ? `<ul>${recent.map((r) => `<li><a href="article.html?title=${encodeURIComponent(r.slug)}">${esc(r.title)}</a> <span class="sub">(${fmtDate(r.updatedAt)})</span></li>`).join('')}</ul>`
      : 'Nothing here yet.';
    document.getElementById('cats').innerHTML = cats.length
      ? `<ul class="cols">${cats.map((c) => `<li><a href="search.html?category=${encodeURIComponent(c.name)}">${esc(c.name)}</a> (${c.count})</li>`).join('')}</ul>`
      : 'No categories yet.';
  } catch (e) {
    document.getElementById('stat').textContent = '';
    ids.forEach((id) => (document.getElementById(id).innerHTML = `<span style="color:#d33">${esc(e.message)}</span>`));
  }
})();
