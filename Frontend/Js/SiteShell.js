(() => {
  const css = `
#wk-shell{position:relative;min-height:100vh;font:14px/1.6 -apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#202122;background:linear-gradient(#fff 3em,#f6f6f6 50em);
 & a{color:#0645ad;text-decoration:none}
 & a:hover{text-decoration:underline}
 & a.new{color:#ba0000}
 & #wk-personal{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:1.2em;padding:.6em 1em;font-size:.8em}
 & #wk-top{margin-left:11em;display:flex;justify-content:space-between;align-items:flex-end;height:2.6em;padding-right:1em;gap:.5em}
 & .tabs{display:flex;gap:2px}
 & .tab{display:inline-block;padding:.5em 1em .4em;background:#fff;border:1px solid #a7d7f9;border-bottom:0;font-size:.85em;color:#0645ad}
 & .tab.on{color:#202122}
 & .tab.dim{color:#72777d;background:#f8f9fa}
 & .tools{display:flex;align-items:flex-end;gap:.6em}
 & #wk-search{position:relative;display:flex;gap:4px;margin-bottom:4px}
 & #wk-search input{width:15em;max-width:36vw}
 & #wk-suggest{position:absolute;top:100%;left:0;right:0;z-index:20;background:#fff;border:1px solid #a2a9b1;display:flex;flex-direction:column}
 & #wk-suggest[hidden]{display:none}
 & #wk-suggest a, & #wk-suggest span{padding:.4em .7em;border-bottom:1px solid #eaecf0}
 & #wk-side{position:absolute;top:0;left:0;width:10em;padding:0 .5em}
 & #wk-logo{display:block;text-align:center;padding:1em 0;color:#202122}
 & #wk-logo:hover{text-decoration:none}
 & #wk-logo .globe{display:block;margin:0 auto;width:4.2rem;height:4.2rem;line-height:4rem;border-radius:50%;border:2px solid #72777d;background:#eaecf0;font:400 2.6rem Georgia,"Linux Libertine",serif;color:#202122}
 & #wk-logo b{display:block;font:400 1.25em Georgia,"Linux Libertine",serif;margin-top:.3em}
 & #wk-logo small{color:#54595d;font-size:.75em}
 & .portlet{margin:0 0 1em .5em}
 & .portlet h3{font-size:.75em;color:#54595d;font-weight:400;margin:.5em 0;padding-bottom:.2em;border-bottom:1px solid #c8ccd1}
 & .portlet ul{list-style:none;margin:0;padding:0;font-size:.85em}
 & .portlet li{padding:.15em 0}
 & #wk-main{margin-left:11em;background:#fff;border:1px solid #a7d7f9;border-right:0;padding:1.25em 1.5em 1.5em;min-height:60vh;overflow-x:auto}
 & #wk-foot{margin-left:11em;padding:1em 1.5em;font-size:.75em;color:#54595d}
 & h1, & h2, & h3, & h4{font-family:"Linux Libertine",Georgia,Times,serif;font-weight:400;line-height:1.3;margin:0 0 .25em}
 & h1, & h2{border-bottom:1px solid #a2a9b1}
 & h1{font-size:1.8em}
 & h2{font-size:1.5em;margin-top:1em}
 & h3{font:700 1.2em sans-serif;margin-top:.9em}
 & h4{font:700 1em sans-serif;margin-top:.8em}
 & p{margin:.5em 0 .9em}
 & ul{list-style:disc;margin:.3em 0 .5em 1.6em;padding:0}
 & ol{list-style:decimal;margin:.3em 0 .5em 1.6em;padding:0}
 & .sub{font-size:84%;color:#54595d;margin:0 0 1em;line-height:1.3}
 & .editsec{font:small sans-serif;color:#54595d;margin-left:.4em}
 & .wikitable{background:#f8f9fa;border:1px solid #a2a9b1;border-collapse:collapse;margin:.5em 0 1em}
 & .wikitable th, & .wikitable td{border:1px solid #a2a9b1;padding:.3em .5em;vertical-align:middle;text-align:left}
 & .wikitable th{background:#eaecf0;text-align:center}
 & .infobox{float:right;clear:right;width:22em;max-width:100%;margin:.4em 0 1em 1.4em;border:1px solid #a2a9b1;background:#f8f9fa;font-size:88%;line-height:1.5;border-spacing:3px}
 & .infobox caption{font-weight:700;font-size:125%;text-align:center;padding:.2em 0 .4em;background:#cfe3ff;border:1px solid #a2a9b1;border-bottom:0}
 & .infobox th{text-align:left;vertical-align:top;padding:.25em .6em .25em .3em;width:38%}
 & .infobox td{padding:.25em .3em;vertical-align:top}
 & .infobox .ibimg{text-align:center;padding:.4em}
 & .infobox .ibimg img{width:100%;height:auto;border:1px solid #c8ccd1}
 & .ibcap{font-size:92%;padding-top:.3em}
 & .toc{display:table;border:1px solid #a2a9b1;background:#f8f9fa;padding:7px 14px 7px 12px;font-size:95%;margin:.6em 0 1em}
 & .toc-title{text-align:center;font-weight:700;margin-bottom:.3em}
 & .toc ul{list-style:none;margin:0;padding:0}
 & .toc .toclevel-2{margin-left:1.4em}
 & .toc .toclevel-3{margin-left:2.8em}
 & .tocnumber{color:#202122;margin-right:.4em}
 & .refs{font-size:90%}
 & .catlinks{border:1px solid #a2a9b1;background:#f8f9fa;padding:.4em .8em;margin:1.5em 0 .5em;font-size:90%}
 & .lastedit{font-size:80%;color:#54595d;border-top:1px solid #c8ccd1;padding-top:.5em;margin-top:1em}
 & .mp-welcome{border:1px solid #cedff2;background:#f5faff;padding:.8em 1em;margin-bottom:1em}
 & .mp-welcome .big{font:400 1.8em Georgia,"Linux Libertine",serif}
 & .mp-cols{display:grid;grid-template-columns:1fr 1fr;gap:1em}
 & .mp-box{border:1px solid #a3bfb1;margin-bottom:1em}
 & .mp-box h2{font:700 1em/1.4 sans-serif;margin:0;padding:.25em .7em;border:0;border-bottom:1px solid #a3bfb1;background:#cef2e0}
 & .mp-blue{border-color:#a3b9d4}
 & .mp-blue h2{background:#cedff2;border-color:#a3b9d4}
 & .mp-orange{border-color:#d4b9a3}
 & .mp-orange h2{background:#f2e0ce;border-color:#d4b9a3}
 & .mp-body{padding:.6em .8em}
 & .mp-body ul.cols{columns:3 10em;list-style:none;margin:0}
 & .feat{display:flex;gap:.8em;align-items:flex-start}
 & .feat img{width:150px;height:auto;flex:none;border:1px solid #c8ccd1}
 & .results{list-style:none;margin:1em 0;padding:0}
 & .results li{margin-bottom:1.1em}
 & .rtitle{font-size:1.15em}
 & .rsnip{font-size:90%}
 & .rmeta{font-size:80%;color:#54595d}
 & input:not([type=checkbox]), & select, & textarea{border:1px solid #a2a9b1;border-radius:2px;padding:5px 8px;background:#fff;font:inherit;color:#202122}
 & .btn{display:inline-block;background:#f8f9fa;border:1px solid #a2a9b1;border-radius:2px;padding:5px 12px;cursor:pointer;color:#202122;font:inherit}
 & .btn:hover{background:#fff;text-decoration:none}
 & .btn-primary{background:#36c;border-color:#36c;color:#fff}
 & .btn-primary:hover{background:#447ff5}
 & .wk-form{max-width:26em;border:1px solid #a2a9b1;background:#f8f9fa;padding:.6em 1em 1em;margin:1em 0}
 & .wk-form.wide{max-width:50em}
 & .wk-form label{display:block;margin:.7em 0 0}
 & .wk-form input:not([type=checkbox]), & .wk-form textarea{display:block;width:100%;margin-top:3px}
 & .wk-form textarea{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px}
 & .wk-form .chk{display:flex;gap:.5em;align-items:center}
 & .wk-form .btn{margin-top:1em}
 & .help{font-size:85%;color:#54595d;margin:.3em 0 0}
 & .notice{border:1px solid #a2a9b1;background:#f8f9fa;padding:.5em .8em;margin:.6em 0}
 & .notice[hidden]{display:none}
 & .notice.error{border-color:#d33;background:#fee7e6}
 & .notice.ok{border-color:#14866d;background:#d5fdf4}
 @media (max-width:720px){
  & #wk-side{position:static;width:auto}
  & #wk-top{flex-wrap:wrap;height:auto}
  & #wk-top, & #wk-main, & #wk-foot{margin-left:0}
  & #wk-main{border-left:0}
  & .infobox{float:none;width:100%;margin:1em 0}
  & .mp-cols{grid-template-columns:1fr}
  & #wk-search input{width:10em}
 }
}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const content = document.getElementById('wk-content');
  if (!content) return;
  const p = ROOT, tab = document.body.dataset.tab || 'Article';
  const talk = tab === 'Article' || tab === 'Main Page' ? '<span class="tab dim">Talk</span>' : '';
  const shell = document.createElement('div');
  shell.id = 'wk-shell';
  shell.innerHTML = `
    <div id="wk-personal"></div>
    <div id="wk-top">
      <div class="tabs"><span class="tab on">${esc(tab)}</span>${talk}</div>
      <div class="tools">
        <div class="tabs" id="wk-tabs-right"></div>
        <form id="wk-search" action="${p}search.html">
          <input name="q" placeholder="Search ${esc(SITE_NAME)}" autocomplete="off" aria-label="Search">
          <button class="btn">Search</button>
          <div id="wk-suggest" hidden></div>
        </form>
      </div>
    </div>
    <aside id="wk-side">
      <a id="wk-logo" href="${p}index.html"><span class="globe">W</span><b>${esc(SITE_NAME)}</b><small>The Free Encyclopedia</small></a>
      <div class="portlet"><h3>Navigation</h3><ul>
        <li><a href="${p}index.html">Main page</a></li>
        <li><a href="${p}search.html">All articles</a></li>
        <li><a href="#" id="wk-random">Random article</a></li></ul></div>
      <div class="portlet"><h3>Contribute</h3><ul>
        <li><a href="${p}Admin/articles.html?new=1">Create new article</a></li>
        <li><a href="${p}Admin/index.html">Administration</a></li></ul></div>
    </aside>
    <div id="wk-main"></div>
    <footer id="wk-foot">${esc(SITE_NAME)} — an encyclopedia built with HTML, Tailwind, Express and MongoDB.</footer>`;
  content.before(shell);
  shell.querySelector('#wk-main').appendChild(content);
})();
