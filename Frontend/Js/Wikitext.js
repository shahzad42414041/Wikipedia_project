const Wiki = {
  text: (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'),
  raw: (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'),

  plain(s) {
    return String(s ?? '')
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/\[https?:\/\/\S+?\s+([^\]]+)\]/g, '$1')
      .replace(/'{2,3}/g, '');
  },

  inline(s, known) {
    return Wiki.text(s)
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, t, l) => {
        const slug = slugify(Wiki.raw(t));
        return `<a href="${ROOT}article.html?title=${encodeURIComponent(slug)}"${known.has(slug) ? '' : ' class="new"'}>${l || t}</a>`;
      })
      .replace(/\[(https?:\/\/[^\s\]"']+)(?:\s+([^\]]+))?\]/g, (m, u, l) => `<a href="${u}" rel="noopener" target="_blank">${l || u}</a>`)
      .replace(/'''(.+?)'''/g, '<b>$1</b>')
      .replace(/''(.+?)''/g, '<i>$1</i>');
  },

  render(src, known, opts = {}) {
    const lines = String(src ?? '').replace(/\r/g, '').split('\n');
    const headings = [];
    let html = '', para = [], list = null;
    const flushPara = () => { if (para.length) { html += `<p>${para.map((l) => Wiki.inline(l, known)).join(' ')}</p>`; para = []; } };
    const flushList = () => { if (list) { html += `</${list}>`; list = null; } };
    for (const raw of lines) {
      const line = raw.trim();
      const h = /^(={2,4})\s*(.+?)\s*\1$/.exec(line);
      if (h) {
        flushPara(); flushList();
        const level = h[1].length, id = 's' + headings.length;
        headings.push({ level, id, text: Wiki.plain(h[2]) });
        const edit = opts.editUrl ? ` <span class="editsec">[<a href="${opts.editUrl}">edit</a>]</span>` : '';
        html += `<h${level} id="${id}">${Wiki.inline(h[2], known)}${edit}</h${level}>`;
        continue;
      }
      const li = /^([*#])\s+(.*)$/.exec(line);
      if (li) {
        flushPara();
        const tag = li[1] === '*' ? 'ul' : 'ol';
        if (list && list !== tag) flushList();
        if (!list) { html += `<${tag}>`; list = tag; }
        html += `<li>${Wiki.inline(li[2], known)}</li>`;
        continue;
      }
      if (!line) { flushPara(); flushList(); continue; }
      flushList();
      para.push(line);
    }
    flushPara(); flushList();
    return { html, headings };
  },
};
