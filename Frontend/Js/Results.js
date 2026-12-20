(async () => {
  const list = document.getElementById('results');
  if (!list) return;
  const q = (qs('q') || '').trim(), cat = qs('category') || '';
  const meta = document.getElementById('meta');
  document.getElementById('rtitle').textContent = cat ? `Category: ${cat}` : q ? 'Search results' : 'All articles';
  const params = new URLSearchParams();
  if (q) params.set('search', q);
  if (cat) params.set('category', cat);
  try {
    const items = await api('/articles?' + params, { auth: false });
    const ql = q.toLowerCase();
    const score = (a) => { const t = a.title.toLowerCase(); return t === ql ? 0 : t.startsWith(ql) ? 1 : t.includes(ql) ? 2 : 3; };
    if (q) items.sort((a, b) => score(a) - score(b) || a.title.localeCompare(b.title));
    const exact = items.some((a) => a.slug === slugify(q));
    const create = q && !exact
      ? ` The page “<a class="new" href="${ROOT}Admin/articles.html?new=1&title=${encodeURIComponent(q)}">${esc(q)}</a>” does not exist on this site. You can create it.`
      : '';
    meta.innerHTML = `${items.length} ${items.length === 1 ? 'article' : 'articles'} found${q ? ` for “${esc(q)}”` : ''}.${create}`;
    list.innerHTML = items.map((a) => {
      const text = Wiki.plain(a.summary);
      return `<li><div class="rtitle"><a href="article.html?title=${encodeURIComponent(a.slug)}">${esc(a.title)}</a></div>
        <div class="rsnip">${esc(text.slice(0, 220))}${text.length > 220 ? '…' : ''}</div>
        <div class="rmeta">${(a.categories || []).map(esc).join(', ')}${a.categories && a.categories.length ? ' — ' : ''}last edited ${fmtDate(a.updatedAt)}</div></li>`;
    }).join('') || '<li>There were no results matching your query.</li>';
  } catch (e) { meta.innerHTML = `<span style="color:#d33">${esc(e.message)}</span>`; }
})();
