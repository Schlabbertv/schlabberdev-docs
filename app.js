(function () {
  const D = window.DOCS;
  const $ = s => document.querySelector(s);
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  // Sprache: Browser, Wahl merken. Umschalter erscheint erst, wenn es englische Seiten gibt.
  const hasEn = D.groups.some(g => g.pages.some(p => p.en));
  let lang = localStorage.getItem('sd-lang') || ((navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en');
  if (!hasEn) lang = 'de';
  const L = (de, en) => (lang === 'en' && en ? en : de);
  function setLang(l) { lang = l; localStorage.setItem('sd-lang', l); document.documentElement.lang = l; render(); }
  if (hasEn) {
    $('.lang').classList.add('on');
    document.querySelectorAll('.lang button').forEach(b => b.onclick = () => setLang(b.dataset.l));
  }
  document.documentElement.lang = lang;

  // Inline Formatierung
  function inline(t) {
    const vers = [];
    t = t.replace(/<span class="ver">([^<]+)<\/span>\s*/g, (_, v) => { vers.push(v); return '\u0001' + (vers.length - 1) + '\u0001'; });
    t = esc(t);
    t = t.replace(/\u0001(\d+)\u0001/g, (_, i) => '<span class="ver">' + esc(vers[i]) + '</span>');
    const codes = [];
    t = t.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, a, h) => `<a href="${h}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${a}</a>`);
    t = t.replace(/==(.+?)==/g, '<mark>$1</mark>');
    return t.replace(/\u0000(\d+)\u0000/g, (_, i) => '<code>' + codes[i] + '</code>');
  }

  function hl(code, langName) {
    if (!/lua|sql|cfg/.test(langName || '')) return esc(code);
    const re = /(--.*$|#.*$)|('[^'\n]*'|"[^"\n]*")|\b(local|function|end|if|then|else|elseif|return|for|in|do|not|and|or|true|false|nil|ensure|stop|start|add_ace|set|INSERT|IGNORE|INTO|VALUES|allow)\b|\b(\d+(?:\.\d+)?)\b/gm;
    let out = '', last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? 'tk-c' : m[2] ? 'tk-s' : m[3] ? 'tk-k' : 'tk-n';
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }

  let slugCount = {};
  const slug = t => { let s = t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9äöüß]+/g, '-').replace(/^-|-$/g, ''); slugCount[s] = (slugCount[s] || 0) + 1; return slugCount[s] > 1 ? s + '-' + slugCount[s] : s; };

  function md(src) {
    slugCount = {};
    const lines = src.replace(/\r/g, '').split('\n');
    let out = '', i = 0;
    while (i < lines.length) {
      let l = lines[i];
      if (/^```/.test(l)) {
        const lg = l.slice(3).trim(); const buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++;
        out += `<pre><button class="copy">Kopieren</button><code>${hl(buf.join('\n'), lg)}</code></pre>`;
        continue;
      }
      if (/^### /.test(l)) { const t = inline(l.slice(4)); out += `<h3 id="${slug(t)}">${t}</h3>`; i++; continue; }
      if (/^## /.test(l)) { const t = inline(l.slice(3)); out += `<h2 id="${slug(t)}">${t}</h2>`; i++; continue; }
      if (/^\|/.test(l)) {
        const rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
        const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        let h = '<div class="tbl"><table><thead><tr>' + cells(rows[0]).map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>';
        rows.slice(2).forEach(r => h += '<tr>' + cells(r).map(c => `<td>${inline(c)}</td>`).join('') + '</tr>');
        out += h + '</tbody></table></div>';
        continue;
      }
      if (/^!!?> /.test(l)) {
        const warn = l.startsWith('!!'); const buf = [];
        while (i < lines.length && /^!!?> /.test(lines[i])) buf.push(lines[i++].replace(/^!!?> /, ''));
        out += `<div class="note${warn ? ' warn' : ''}"><p>${inline(buf.join(' '))}</p></div>`;
        continue;
      }
      if (/^(•|-) /.test(l)) {
        const buf = [];
        while (i < lines.length && /^(•|-) /.test(lines[i])) buf.push(lines[i++].replace(/^(•|-) /, ''));
        out += '<ul>' + buf.map(b => `<li>${inline(b)}</li>`).join('') + '</ul>';
        continue;
      }
      if (/^\d+\. /.test(l)) {
        const buf = []; const n0 = parseInt(l, 10);
        while (i < lines.length && /^\d+\. /.test(lines[i])) buf.push(lines[i++].replace(/^\d+\. /, ''));
        out += (n0 > 1 ? `<ol start="${n0}">` : '<ol>') + buf.map(b => `<li>${inline(b)}</li>`).join('') + '</ol>';
        continue;
      }
      if (/^\[\[cards\]\]/.test(l)) {
        i++; let h = '<div class="cards">';
        while (i < lines.length && lines[i].trim() && !/^\[\[\/cards\]\]/.test(lines[i])) {
          const [title, text, href, tag] = lines[i++].split('||').map(s => s.trim());
          h += `<a class="card" href="${href}">${tag ? `<span class="tag">${esc(tag)}</span>` : ''}<b>${inline(title)}</b><span>${inline(text || '')}</span></a>`;
        }
        i++;
        out += h + '</div>';
        continue;
      }
      if (/^<(div|h1|p)/.test(l)) { out += l; i++; continue; }
      if (!l.trim()) { i++; continue; }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(```|##|\||!!?> |• |- |\d+\. |\[\[|<(div|h1|p))/.test(lines[i])) buf.push(lines[i++]);
      out += `<p>${inline(buf.join(' '))}</p>`;
    }
    return out;
  }

  // Alle Seiten in Reihenfolge
  const flat = [];
  D.groups.forEach(g => g.pages.forEach(p => flat.push({ g, p, path: `#/${g.id}/${p.id}` })));

  function sidebar(cur) {
    let h = '';
    let lastSec = null;
    D.groups.forEach(g => {
      const sec = L(g.section, g.sectionEn);
      if (sec && sec !== lastSec) { h += `<h6>${esc(sec)}</h6>`; lastSec = sec; }
      const open = cur && cur.g === g;
      h += `<div class="grp${open ? ' open' : ''}" data-g="${g.id}"><button><span class="dot${g.free ? ' free' : ''}"></span>${esc(L(g.title, g.titleEn))}<i>›</i></button><ul>`;
      g.pages.forEach(p => {
        h += `<li><a class="lnk${cur && cur.p === p ? ' act' : ''}" href="#/${g.id}/${p.id}">${esc(L(p.title, p.titleEn))}</a></li>`;
      });
      h += '</ul></div>';
    });
    $('#side').innerHTML = h;
    document.querySelectorAll('.grp>button').forEach(b => b.onclick = () => b.parentElement.classList.toggle('open'));
  }

  function toc() {
    const hs = [...document.querySelectorAll('.main h2, .main h3')];
    $('#toc').innerHTML = hs.length > 1 ? `<b>${L('Auf dieser Seite', 'On this page')}</b>` + hs.map(h => `<a class="${h.tagName.toLowerCase()}" href="#${location.hash.split('#')[1]}#${h.id}" data-id="${h.id}">${[...h.childNodes].map(n => n.textContent.trim()).filter(Boolean).join(" · ")}</a>`).join('') : '';
    $('#toc').querySelectorAll('a').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.id).scrollIntoView({ behavior: 'smooth' }); });
  }

  function render() {
    document.body.classList.remove('nav-open');
    const hash = location.hash.replace(/^#/, '');
    const [path, anchor] = hash.split('#');
    const parts = path.replace(/^\//, '').split('/');
    let cur = flat.find(f => f.g.id === parts[0] && f.p.id === parts[1]);
    if (!cur && parts[0]) { const g = D.groups.find(x => x.id === parts[0]); if (g) cur = flat.find(f => f.g === g); }
    sidebar(cur);
    let html;
    if (!cur) {
      html = md(L(D.home.de, D.home.en));
      document.title = 'Schlabber.Dev Docs';
    } else {
      const idx = flat.indexOf(cur);
      const prev = flat[idx - 1], next = flat[idx + 1];
      const body = L(cur.p.md, cur.p.en);
      html = `<div class="crumb">${esc(L(cur.g.title, cur.g.titleEn))}</div><h1>${inline(L(cur.p.h1 || cur.p.title, cur.p.h1En || cur.p.titleEn))}</h1>` +
        (cur.p.lead ? `<p class="lead">${inline(L(cur.p.lead, cur.p.leadEn))}</p>` : '') + md(body) +
        `<div class="pager">${prev ? `<a href="${prev.path}"><small>${L('Zurück', 'Previous')}</small>${esc(L(prev.p.title, prev.p.titleEn))}</a>` : '<span style="flex:1"></span>'}${next ? `<a class="next" href="${next.path}"><small>${L('Weiter', 'Next')}</small>${esc(L(next.p.title, next.p.titleEn))}</a>` : '<span style="flex:1"></span>'}</div>`;
      document.title = L(cur.p.title, cur.p.titleEn) + ' · ' + L(cur.g.title, cur.g.titleEn) + ' · Schlabber.Dev Docs';
    }
    html += `<div class="foot"><span>© Schlabber.Dev</span><a href="https://schlabberdev-webstore.tebex.io" target="_blank" rel="noopener">Shop</a><a href="https://discord.gg/RxB3f6Wr5X" target="_blank" rel="noopener">Discord</a></div>`;
    $('#main').innerHTML = html;
    document.querySelectorAll('pre .copy').forEach(b => b.onclick = () => {
      navigator.clipboard.writeText(b.nextElementSibling.innerText);
      b.textContent = L('Kopiert', 'Copied'); setTimeout(() => b.textContent = L('Kopieren', 'Copy'), 1400);
    });
    document.querySelectorAll('pre .copy').forEach(b => b.textContent = L('Kopieren', 'Copy'));
    toc();
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('act', b.dataset.l === lang));
    $('#q').placeholder = L('Wonach suchst du?', 'What are you looking for?');
    if (anchor && document.getElementById(anchor)) document.getElementById(anchor).scrollIntoView();
    else window.scrollTo(0, 0);
  }

  // Suche
  let sel = 0, hits = [];
  window.openSearch = () => { $('#search').classList.add('on'); $('#q').value = ''; find(''); setTimeout(() => $('#q').focus(), 10); };
  window.closeSearch = () => $('#search').classList.remove('on');
  function find(q) {
    q = q.trim().toLowerCase();
    hits = [];
    if (q) flat.forEach(f => {
      const text = L(f.p.md, f.p.en).replace(/[`*#|=\[\]]/g, ' ');
      const title = L(f.p.title, f.p.titleEn), grp = L(f.g.title, f.g.titleEn);
      const hay = (title + ' ' + grp).toLowerCase();
      const ti = hay.indexOf(q), bi = text.toLowerCase().indexOf(q);
      if (ti < 0 && bi < 0) return;
      let snip = '';
      if (bi >= 0) { const s = Math.max(0, bi - 40); snip = (s ? '…' : '') + esc(text.slice(s, bi)) + '<b>' + esc(text.slice(bi, bi + q.length)) + '</b>' + esc(text.slice(bi + q.length, bi + q.length + 70)) + '…'; }
      hits.push({ f, score: ti >= 0 ? 0 : 1, html: `<b>${esc(grp)}</b> · ${esc(title)}<small>${snip}</small>` });
    });
    hits.sort((a, b) => a.score - b.score);
    sel = 0;
    $('#results').innerHTML = q ? (hits.length ? hits.slice(0, 30).map((h, i) => `<a href="${h.f.path}" class="${i === 0 ? 'sel' : ''}">${h.html}</a>`).join('') : `<div class="empty">${L('Nichts gefunden.', 'Nothing found.')}</div>`) : `<div class="empty">${L('Tippe zum Beispiel ox_inventory, Webhook oder Export.', 'Try ox_inventory, webhook or export.')}</div>`;
    $('#results').querySelectorAll('a').forEach(a => a.onclick = closeSearch);
  }
  $('#q').oninput = e => find(e.target.value);
  $('#q').onkeydown = e => {
    const as = [...$('#results').querySelectorAll('a')];
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + as.length) % as.length; as.forEach((a, i) => a.classList.toggle('sel', i === sel)); as[sel] && as[sel].scrollIntoView({ block: 'nearest' }); }
    if (e.key === 'Enter' && as[sel]) { location.hash = as[sel].getAttribute('href'); closeSearch(); }
    if (e.key === 'Escape') closeSearch();
  };
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  window.addEventListener('hashchange', render);
  render();
})();

document.addEventListener('click', e => {
  const img = e.target.closest('.shot img');
  if (img) { const lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = `<img src="${img.src}" alt="">`; lb.onclick = () => lb.remove(); document.body.appendChild(lb); }
});
