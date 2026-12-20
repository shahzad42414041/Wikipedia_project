(async () => {
  const box = document.getElementById('article');
  if (!box) return;
  const rawTitle = (qs('title') || '').trim(), key = slugify(rawTitle);
  if (!key) { location.href = 'index.html'; return; }

  let titles;
  try { titles = await api('/articles/titles', { auth: false }); }
  catch (e) { box.innerHTML = `<div class="notice error">${esc(e.message)}</div>`; return; }
  const known = new Set(titles.map((t) => t.slug));

  if (!known.has(key)) {
    document.title = rawTitle + ' – ' + SITE_NAME;
    box.innerHTML = `<h1>${esc(rawTitle)}</h1>
      <div class="notice">This site does not have an article with this exact name.
      <a class="new" href="${ROOT}Admin/articles.html?new=1&title=${encodeURIComponent(rawTitle)}">Create the page “${esc(rawTitle)}”</a>,
      or <a href="search.html?q=${encodeURIComponent(rawTitle)}">search for “${esc(rawTitle)}”</a> in other articles.</div>`;
    return;
  }

  try {
    const { article: a, related } = await api('/articles/' + encodeURIComponent(key), { auth: false });
    document.title = a.title + ' – ' + SITE_NAME;
    const edit = `${ROOT}Admin/articles.html?edit=${a._id}`;
    document.getElementById('wk-tabs-right').innerHTML = `<span class="tab on">Read</span><a class="tab" href="${edit}">Edit</a>`;

    const lead = Wiki.render(a.summary, known).html;
    const body = Wiki.render(a.body, known, { editUrl: edit });
    const heads = [...body.headings];
    if (related.length) heads.push({ level: 2, id: 'see-also', text: 'See also' });
    if (a.references.length) heads.push({ level: 2, id: 'references', text: 'References' });

    const n = [0, 0, 0];
    const toc = heads.length >= 3
      ? `<div class="toc"><div class="toc-title">Contents</div><ul>${heads.map((h) => {
          const l = Math.min(h.level, 4) - 2;
          n[l]++;
          for (let k = l + 1; k < 3; k++) n[k] = 0;
          return `<li class="toclevel-${l + 1}"><a href="#${h.id}"><span class="tocnumber">${n.slice(0, l + 1).join('.')}</span>${esc(h.text)}</a></li>`;
        }).join('')}</ul></div>` : '';

    const rows = (a.infobox || []).filter((r) => r.key);
    const info = rows.length || a.image
      ? `<table class="infobox"><caption>${esc(a.title)}</caption>
        ${a.image ? `<tr><td colspan="2" class="ibimg">${imgTag(a.image, a.title)}${a.caption ? `<div class="ibcap">${Wiki.inline(a.caption, known)}</div>` : ''}</td></tr>` : ''}
        ${rows.map((r) => `<tr><th>${esc(r.key)}</th><td>${Wiki.inline(r.value, known)}</td></tr>`).join('')}</table>` : '';

    const cats = (a.categories || []).map((c) => `<a href="search.html?category=${encodeURIComponent(c)}">${esc(c)}</a>`).join(' | ');

    box.innerHTML = `
      <h1>${esc(a.title)}</h1>
      <div class="sub">From ${esc(SITE_NAME)}, the free encyclopedia</div>
      ${info}${lead}${toc}${body.html}
      ${related.length ? `<h2 id="see-also">See also</h2><ul>${related.map((r) => `<li><a href="article.html?title=${encodeURIComponent(r.slug)}">${esc(r.title)}</a></li>`).join('')}</ul>` : ''}
      ${a.references.length ? `<h2 id="references">References</h2><ol class="refs">${a.references.map((r) => `<li>${Wiki.inline(r, known)}</li>`).join('')}</ol>` : ''}
      ${cats ? `<div class="catlinks"><b>Categories</b>: ${cats}</div>` : ''}
      <div class="lastedit">This page was last edited on ${fmtDate(a.updatedAt)}. It has been viewed ${a.views.toLocaleString()} times.</div>`;
  } catch (e) { box.innerHTML = `<div class="notice error">${esc(e.message)}</div>`; }
})();
