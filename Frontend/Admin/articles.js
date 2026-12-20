(async () => {
  const tbody = document.getElementById('rows');
  if (!tbody || !Admin.guard()) return;
  const form = document.getElementById('aform'), E = form.elements, msg = document.getElementById('msg');
  const panel = document.getElementById('editor'), title = document.getElementById('ftitle');
  let items = [], editing = null;
  const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

  async function load() {
    try { items = await api('/articles'); } catch (e) { return notice(msg, e.message, 'error'); }
    tbody.innerHTML = items.map((a) => `<tr>
      <td><a href="../article.html?title=${encodeURIComponent(a.slug)}">${esc(a.title)}</a>${a.featured ? ' ★' : ''}</td>
      <td>${(a.categories || []).map(esc).join(', ')}</td><td>${fmtDate(a.updatedAt)}</td><td>${a.views}</td>
      <td><a href="#" data-e="${a._id}">edit</a> · <a href="#" data-d="${a._id}" style="color:#d33">delete</a></td></tr>`).join('')
      || '<tr><td colspan="5">No articles yet. Use “Create new article”.</td></tr>';
    tbody.querySelectorAll('[data-e]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); openEditor(a.dataset.e); }));
    tbody.querySelectorAll('[data-d]').forEach((a) => (a.onclick = async (e) => {
      e.preventDefault();
      const item = items.find((x) => x._id === a.dataset.d);
      if (!confirm(`Delete “${item.title}”? This cannot be undone.`)) return;
      try { await api('/articles/' + item._id, { method: 'DELETE' }); notice(msg, `Deleted “${item.title}”.`, 'ok'); load(); }
      catch (err) { notice(msg, err.message, 'error'); }
    }));
  }

  async function openEditor(id, presetTitle = '') {
    editing = id || null;
    form.reset();
    if (id) {
      try {
        const { article: a } = await api('/articles/' + id, { auth: false });
        title.textContent = 'Editing ' + a.title;
        E.title.value = a.title;
        E.categories.value = (a.categories || []).join(', ');
        E.image.value = a.image || '';
        E.caption.value = a.caption || '';
        E.summary.value = a.summary || '';
        E.infobox.value = (a.infobox || []).map((r) => `${r.key}: ${r.value}`).join('\n');
        E.body.value = a.body || '';
        E.references.value = (a.references || []).join('\n');
        E.featured.checked = !!a.featured;
      } catch (err) { return notice(msg, err.message, 'error'); }
    } else {
      title.textContent = 'Creating a new article';
      E.title.value = presetTitle;
    }
    panel.hidden = false;
    panel.scrollIntoView();
  }

  document.getElementById('newBtn').onclick = (e) => { e.preventDefault(); openEditor(); };
  document.getElementById('cancel').onclick = () => (panel.hidden = true);

  form.onsubmit = async (e) => {
    e.preventDefault();
    const body = {
      title: E.title.value.trim(),
      categories: E.categories.value.split(',').map((s) => s.trim()).filter(Boolean),
      image: E.image.value.trim(), caption: E.caption.value.trim(), summary: E.summary.value.trim(),
      infobox: lines(E.infobox.value).map((l) => {
        const i = l.indexOf(':');
        return i < 0 ? { key: l, value: '' } : { key: l.slice(0, i).trim(), value: l.slice(i + 1).trim() };
      }),
      body: E.body.value, references: lines(E.references.value), featured: E.featured.checked,
    };
    try {
      await api(editing ? '/articles/' + editing : '/articles', { method: editing ? 'PUT' : 'POST', body });
      panel.hidden = true;
      notice(msg, editing ? 'Page saved.' : 'Article created. It is now live.', 'ok');
      await load();
    } catch (err) { notice(msg, err.message, 'error'); }
  };

  await load();
  if (qs('edit')) openEditor(qs('edit'));
  else if (qs('new')) openEditor(null, qs('title') || '');
})();
