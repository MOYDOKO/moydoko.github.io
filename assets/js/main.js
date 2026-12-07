(function () {
  'use strict';

  var WA_NUMBER = '218943804792', WA_URL = 'https://wa.me/' + WA_NUMBER;

  var D = window.SITE_DATA, doc = document, root = doc.documentElement;
  var force = /[?&]motion=1(?:&|$)/.test(location.search);
  if (force) [].forEach.call(doc.styleSheets, function (sh) { try { for (var i = sh.cssRules.length - 1; i >= 0; i--) { var r = sh.cssRules[i]; if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) sh.deleteRule(i); } } catch (e) {} });
  var reduce = !force && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var vw = innerWidth, vh = innerHeight, lang = 'en', lenis = null;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(e0, e1, x) { var t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function easeIO(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function pad3(n) { return ('00' + n).slice(-3); }
  function T(en, ar) { return lang === 'ar' ? ar : en; }
  function introDoneOnce() { return root.classList.contains('intro-done') && !root.classList.contains('no-loader'); }
  function docTop(el) { return el.getBoundingClientRect().top + scrollY; }
  function getPath(p) { return p.split('.').reduce(function (o, k) { return o && o[k]; }, D); }
  function isVid(it) { return it && /\.mp4$/.test(it.src); }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0); addEventListener('load', function () { if (!introDoneOnce()) scrollTo(0, 0); });  // every visit opens at the top (index.html drops a #section)

  var relabels = [];
  function lab(fn) { relabels.push(fn); fn(); }
  function splitEl(el) {
    var t = el.querySelector('.t'); if (!t) return;
    var words = t.textContent.trim().split(/\s+/); t.textContent = '';
    words.forEach(function (w, i) {
      var o = doc.createElement('span'); o.className = 'w';
      var s = doc.createElement('span'); s.textContent = w; s.style.transitionDelay = (i * 45) + 'ms';
      o.appendChild(s); t.appendChild(o); if (i < words.length - 1) t.appendChild(doc.createTextNode(' '));
    });
  }
  $$('img[data-alt-ar]').forEach(function (i) { i.setAttribute('data-alt-en', i.alt); });
  function setLang(l, first) {
    lang = l; root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    $$('.t').forEach(function (n) { var v = n.getAttribute('data-' + l); if (v != null) n.textContent = v; });
    $$('[data-aria-en]').forEach(function (n) { n.setAttribute('aria-label', n.getAttribute('data-aria-' + l)); });
    $$('[data-ph-en]').forEach(function (n) { n.setAttribute('placeholder', n.getAttribute('data-ph-' + l)); });
    $$('img[data-alt-ar]').forEach(function (i) { i.alt = i.getAttribute('data-alt-' + l); });
    $$('.hc').forEach(function (n) { n.textContent = n.getAttribute('data-' + l); });
    $$('[data-split]').forEach(splitEl);
    relabels.forEach(function (fn) { fn(); });
    $('#loaderSr').textContent = T('Loading', 'جارٍ التحميل');
    doc.title = T('EMHEMAD BLHOOD · AI films, YouTube editing, editing for brands', 'EMHEMAD BLHOOD · أفلام بالذكاء الاصطناعي، مونتاج يوتيوب، مونتاج للعلامات التجارية');
    try { localStorage.setItem('lang', l); } catch (e) {}
    if (!first) requestAnimationFrame(function () { measure(true); });
  }
  $('#langBtn').addEventListener('click', function () { setLang(lang === 'ar' ? 'en' : 'ar'); });

  if (!reduce && window.Lenis) lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
  function goTo(hash) {
    var el = hash === '#top' ? null : $(hash); if (hash !== '#top' && !el) return;
    var y = el ? docTop(el) : 0;
    var hd = el && (el.matches('h1,h2,h3') ? el : el.querySelector('h1,h2'));  // the target can be a heading itself (#channels)
    if (hd) { var room = $('.top').getBoundingClientRect().bottom + 16, gap = docTop(hd) - y; if (gap < room) y = Math.max(0, y - (room - gap)); }
    if (lenis) lenis.scrollTo(y, { duration: 1.4, easing: function (t) { return 1 - Math.pow(1 - t, 4); } }); else scrollTo({ top: y });
    if (el) { if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); }
  }
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.id === 'waBtn') return; var h = a.getAttribute('href'); if (h.length < 2) return;
    e.preventDefault(); closeMenu(true);
    var pf = a.getAttribute('data-play-film');  // "Watch the full film": open the player on that film (its English title) instead of scrolling to its block
    if (pf) { var ff = filmsIn('ai').filter(function (f) { return f.en === pf; })[0]; if (ff) { PL.list = blockList('ai'); openPlayer(PL.list.indexOf(ff)); return; } }
    goTo(h);
  });

  var MM = window.MediaManager.create({
    reduced: reduce,
    onChange: function (v, on) { var c = v.closest && v.closest('.card'); if (c) c.classList.toggle('playing', on); }
  });

  function makeCard(it, opt) {
    opt = opt || {};
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'card tilt';
    var vid = isVid(it) || !!it.clip;
    var media = doc.createElement('span'); media.className = 'media' + (opt.fit === 'contain' ? ' contain' : '');
    if (opt.ratio) b.style.setProperty('--ratio', opt.ratio);
    var img = doc.createElement('img'); img.loading = 'lazy'; img.decoding = 'async'; img.alt = '';
    img.src = it.clip ? it.src : (it.poster || it.src); if (it.pos) img.style.objectPosition = it.pos;
    media.appendChild(img);
    if (vid) { var p = doc.createElement('i'); p.className = 'play'; p.setAttribute('aria-hidden', 'true'); media.appendChild(p); }
    var cap = doc.createElement('span'); cap.className = 'card-cap';
    var tg = doc.createElement('span'); tg.className = 'tag'; var ti = doc.createElement('span'); ti.className = 'card-title';
    cap.appendChild(tg); cap.appendChild(ti); b.appendChild(media); b.appendChild(cap);
    b.setAttribute('data-cursor', vid ? 'Play' : 'Open'); b.setAttribute('data-cursor-ar', vid ? 'شغّل' : 'افتح');
    lab(function () {
      tg.textContent = T(opt.tagEn || '', opt.tagAr || ''); ti.textContent = it[lang];
      b.setAttribute('aria-label', (vid ? T('Play: ', 'شغّل: ') : T('Open: ', 'افتح: ')) + it[lang]);
    });
    b._item = it; b._media = media;
    return b;
  }
  function inlinePlay(card, clip, mode) {
    var v = card._video;
    if (!v) {
      v = doc.createElement('video'); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.setAttribute('disablepictureinpicture', '');
      card._media.appendChild(v); card._video = v;
      MM.add(v, { src: clip.src, poster: clip.poster || '', auto: mode === 'auto', disposable: mode !== 'auto', onEvict: function () { card._video = null; } });
    }
    if (mode === 'auto') return;
    if (mode === 'toggle' && !v.paused) { MM.stop(v); card.classList.remove('playing'); return; }
    MM.play(v);
  }
  function wireCards(container, items, cards) {
    var imgs = [];
    cards.forEach(function (c, i) {
      var it = items[i];
      if (isVid(it) || it.clip) {
        var clip = it.clip || it;
        c.addEventListener('click', function () { if (c.__drag) return; inlinePlay(c, clip, 'toggle'); });
        if (fine && !reduce) {
          c.addEventListener('pointerenter', function () { inlinePlay(c, clip, 'now'); });
          c.addEventListener('pointerleave', function () { if (c._video && !c._video._auto) { MM.stop(c._video); c.classList.remove('playing'); } });
        }
      } else imgs.push({ el: c, item: it });
    });
    imgs.forEach(function (e) { e.el.addEventListener('click', function () { if (e.el.__drag) return; openViewer(e, e.el, imgs); }); });
  }
  function buildList(container, opt) {
    var path = container.getAttribute('data-list') || container.getAttribute('data-cards') || container.getAttribute('data-loops');
    var items = getPath(path) || [];
    var cards = items.map(function (it, i) {
      var c = makeCard(it, { ratio: container.getAttribute('data-ar-ratio'), fit: container.getAttribute('data-fit'), tagEn: it.tag_en || container.getAttribute('data-tag-en'), tagAr: it.tag_ar || container.getAttribute('data-tag-ar') });
      c.style.setProperty('--i', i); container.appendChild(c); return c;
    });
    wireCards(container, items, cards);
    return { items: items, cards: cards };
  }
  $$('[data-list],[data-cards]').forEach(function (c) { buildList(c); });
  function syncLoops(vs) {
    var lead = vs[0], back = true; if (!lead) return;
    lead.addEventListener('playing', function () {
      if (!back) return; back = false;
      vs.forEach(function (v) { try { v.currentTime = 0; } catch (e) {} });
    });
    lead.addEventListener('pause', function () { if (lead._mm && !lead._mm.want) back = true; });
    lead.addEventListener('timeupdate', function () {
      vs.forEach(function (v) { if (v !== lead && !v.paused && Math.abs(v.currentTime - lead.currentTime) > 0.12) v.currentTime = lead.currentTime; });
    });
  }
  $$('[data-loops]').forEach(function (c) {
    var r = buildList(c);
    if (!c.hasAttribute('data-sync')) { if (r.cards[0]) inlinePlay(r.cards[0], r.items[0], 'auto'); return; }
    r.cards.forEach(function (k, i) { inlinePlay(k, r.items[i], 'auto'); });
    syncLoops(r.cards.map(function (k) { return k._video; }));
  });
  $$('video[data-mm]').forEach(function (v) { MM.add(v, { auto: true }); });

  $$('.rail,.fan').forEach(function (rail) {
    var down = false, sx = 0, sl = 0, moved = 0, last = 0, lt = 0, vel = 0;
    rail.addEventListener('focusin', function (e) {
      var c = e.target.closest('.card'); if (!c || c.parentNode !== rail) return;
      var r = rail.getBoundingClientRect(), b = c.getBoundingClientRect(), pad = 10;
      if (b.right > r.right - pad) rail.scrollLeft += b.right - r.right + pad; else if (b.left < r.left + pad) rail.scrollLeft -= r.left + pad - b.left;
    });
    rail.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = rail.scrollLeft; last = e.clientX; lt = performance.now(); });
    addEventListener('pointermove', function (e) {
      if (!down) return; var dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      if (moved > 6) { rail.classList.add('dragging'); rail.scrollLeft = sl - dx; }
      var now = performance.now(); vel = (e.clientX - last) / Math.max(1, now - lt) * 1000; last = e.clientX; lt = now;
    });
    addEventListener('pointerup', function () {
      if (!down) return; down = false; rail.classList.remove('dragging');
      if (moved > 6) {
        $$('.card', rail).forEach(function (c) { c.__drag = true; }); setTimeout(function () { $$('.card', rail).forEach(function (c) { c.__drag = false; }); }, 50);
        if (!reduce) { var v = -vel; (function glide() { v *= 0.93; rail.scrollLeft += v / 60; if (Math.abs(v) > 20) requestAnimationFrame(glide); })(); }
      }
    });
  });

  var jk1 = $('.jk1'), swField = $('#swField'), plateTint = $('.plate-tint'), plateNote = $('#plateNote');
  D.swatches.forEach(function (s, i) {
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'sw' + (i === 0 ? '' : '');
    b.style.setProperty('--c', s.hex); b.style.setProperty('--fg', s.fg);
    b.innerHTML = '<b></b><small dir="ltr">' + s.hex + '</small><span></span>';
    b.setAttribute('aria-pressed', 'false');
    lab(function () { $('b', b).textContent = s[lang]; $('span', b).textContent = s['from_' + lang]; b.setAttribute('aria-label', s[lang] + ' ' + s.hex); });
    b.addEventListener('click', function () {
      if (b.classList.contains('on')) { copyText(s.hex).then(function (ok) { plateNote.textContent = ok ? T('Copied ' + s.hex + '.', 'نُسخ الرمز ' + s.hex + '.') : s.hex; }); return; }
      pickSwatch(s, b);
    });
    $('#swatches').appendChild(b);
  });
  function pickSwatch(s, b) {
    $$('.sw').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    var hint = doc.createElement('span'); hint.className = 't'; hint.setAttribute('data-en', 'Press a colour again to copy its code.'); hint.setAttribute('data-ar', 'اضغط على اللون مرة أخرى لنسخ رمزه.');
    hint.textContent = hint.getAttribute('data-' + lang); plateNote.textContent = ''; plateNote.appendChild(hint);
    var r = jk1.getBoundingClientRect(), br = b.getBoundingClientRect();
    var layer = doc.createElement('i'); layer.style.background = s.tint;
    layer.style.setProperty('--x', ((br.left + br.width / 2 - r.left) / r.width * 100).toFixed(1) + '%');
    layer.style.setProperty('--y', ((br.top + br.height / 2 - r.top) / r.height * 100).toFixed(1) + '%');
    swField.appendChild(layer);
    requestAnimationFrame(function () { requestAnimationFrame(function () { layer.classList.add('go'); }); });
    setTimeout(function () { jk1.classList.toggle('sw-dark', !!s.dark); }, reduce ? 0 : 380);
    setTimeout(function () { while (swField.children.length > 1) swField.removeChild(swField.firstChild); }, 1000);
    plateTint.style.setProperty('--tint', s.hex); plateTint.classList.add('on'); plateTint.classList.toggle('mono', !!s.dark);
  }

  var FIG = { boy: D.boy, girl: D.girl };
  var FIGALT = {
    boy: { front: ['Him, from the front, in the lime jacket', 'هو من الأمام بالسترة الليمونية'], back: ['Him, from the back', 'هو من الخلف'] },
    girl: { front: ['Her, from the front, in the peach jacket', 'هي من الأمام بالسترة الخوخية'], back: ['Her, from the back, in the peach jacket', 'هي من الخلف بالسترة الخوخية'] }
  };
  var figState = { boy: 'front', girl: 'front' };
  function setFig(name, view, instant) {
    figState[name] = view;
    $$('figure.fig[data-fig="' + name + '"]').forEach(function (fig) {
      var img = $('.cut', fig), src = FIG[name][view];
      if (img.getAttribute('src') === src) return;
      var swapIn = function () { img.src = src; img.alt = FIGALT[name][view][lang === 'ar' ? 1 : 0]; img.onload = function () { img.classList.remove('swap'); }; if (img.complete) img.classList.remove('swap'); };
      if (instant || reduce || !img.getAttribute('src')) swapIn(); else { img.classList.add('swap'); setTimeout(swapIn, 260); }
    });
    $$('.chip[data-fig="' + name + '"]').forEach(function (c) { var on = c.getAttribute('data-view') === view; c.classList.toggle('on', on); c.setAttribute('aria-pressed', String(on)); });
  }
  Object.keys(figState).forEach(function (n) { setFig(n, figState[n], true); });
  lab(function () { Object.keys(figState).forEach(function (n) { $$('figure.fig[data-fig="' + n + '"] .cut').forEach(function (img) { img.alt = FIGALT[n][figState[n]][lang === 'ar' ? 1 : 0]; }); }); });
  $$('.chip[data-fig]').forEach(function (c) { c.addEventListener('click', function () { setFig(c.getAttribute('data-fig'), c.getAttribute('data-view')); }); });
  $$('.stage').forEach(function (st, k) { $$('.fig', st).forEach(function (f, i) { f.style.setProperty('--z', (1 + i * 0.45).toFixed(2)); }); });
  if (fine && !reduce) {
    $$('.stage').forEach(function (st) {
      var sec = st.closest('section');
      sec.addEventListener('pointermove', function (e) { st.style.setProperty('--px', (e.clientX / vw - .5).toFixed(3)); st.style.setProperty('--py', (e.clientY / vh - .5).toFixed(3)); });
      sec.addEventListener('pointerleave', function () { st.style.setProperty('--px', 0); st.style.setProperty('--py', 0); });
    });
  }

  var cast3 = $('#cast3');
  D.omar.cast.forEach(function (m) {
    var w = doc.createElement('div'); w.className = 'member';
    w.innerHTML = '<figure class="fig"><img class="cut" loading="lazy" decoding="async" src="' + m.full + '"><img class="face" loading="lazy" decoding="async" src="' + m.face + '"><i class="shadow" aria-hidden="true"></i></figure><div class="who"><b></b><button type="button" class="chip" aria-pressed="false"></button></div>';
    var fig = $('.fig', w), btn = $('.chip', w);
    btn.addEventListener('click', function () { var on = !fig.classList.contains('portrait'); fig.classList.toggle('portrait', on); btn.setAttribute('aria-pressed', String(on)); btn.classList.toggle('on', on); });
    lab(function () {
      $('b', w).textContent = m[lang]; btn.textContent = T('Face', 'الوجه');
      $('.cut', w).alt = T(m.en + ', full figure', m.ar + (m.fem ? '، بكامل هيئتها' : '، بكامل هيئته')); $('.face', w).alt = T(m.en + ', face', m.ar + '، الوجه');
    });
    cast3.appendChild(w);
  });
  (function () {
    var box = $('#omarPlayer'), list = D.omar.main, cur = 0;
    var main = doc.createElement('div'); main.className = 'mo-main media reveal-img';
    var v = doc.createElement('video'); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.setAttribute('disablepictureinpicture', '');
    var cap = doc.createElement('span'); cap.className = 'mo-cap';
    main.appendChild(v); main.appendChild(cap); box.appendChild(main);
    MM.add(v, { src: list[0].src, poster: list[0].poster, auto: true });
    var thumbs = doc.createElement('div'); thumbs.className = 'mo-thumbs'; box.appendChild(thumbs);
    var btns = list.map(function (it, i) {
      var b = doc.createElement('button'); b.type = 'button'; b.className = i === 0 ? 'on' : '';
      b.innerHTML = '<img alt="" loading="lazy" decoding="async" src="' + it.poster + '">';
      b.addEventListener('click', function () { show(i); });
      thumbs.appendChild(b); return b;
    });
    function show(i) {
      cur = i; var it = list[i];
      MM.setSource(v, it.src, it.poster); MM.play(v);
      btns.forEach(function (b, k) { b.classList.toggle('on', k === i); b.setAttribute('aria-pressed', String(k === i)); });
      cap.textContent = it[lang];
    }
    lab(function () { cap.textContent = list[cur][lang]; btns.forEach(function (b, k) { b.setAttribute('aria-label', T('Play scene: ', 'شغّل المشهد: ') + list[k][lang]); }); main.setAttribute('aria-label', list[cur][lang]); });
  })();

  (function () {
    var lens = $('#lens'); if (!lens) return;
    var bw = $('.lens-bw', lens), c = $('.lens-c', lens), tabs = $('#lensTabs'), idx = 0, all = false;
    var btns = D.bus.pairs.map(function (p, i) {
      var b = doc.createElement('button'); b.type = 'button'; b.className = 'chip' + (i === 0 ? ' on' : ''); b.setAttribute('aria-pressed', String(i === 0));
      b.addEventListener('click', function () { idx = i; show(); }); tabs.appendChild(b); return b;
    });
    var shown = -1;
    new IntersectionObserver(function (es, ob) { if (!es[0].isIntersecting) return; ob.disconnect(); c.loading = 'eager'; bw.loading = 'eager'; }, { rootMargin: '600px 0px' }).observe(lens);
    function edge() { tabs.classList.toggle('at-end', Math.abs(tabs.scrollLeft) + tabs.clientWidth >= tabs.scrollWidth - 4); }
    tabs.addEventListener('scroll', edge, { passive: true }); addEventListener('resize', edge); lab(function () { requestAnimationFrame(edge); });
    var warm = {};
    btns.forEach(function (b, i) { function w() { var s = D.bus.pairs[i].c; if (warm[s]) return; warm[s] = new Image(); warm[s].src = s; } b.addEventListener('pointerenter', w); b.addEventListener('focus', w); });
    function show() {
      var p = D.bus.pairs[idx];
      if (shown !== idx) {
        if (shown < 0 || reduce) { bw.src = p.bw; c.src = p.c; }
        else { lens.classList.add('swap'); setTimeout(function () { bw.src = p.bw; c.src = p.c; var done = function () { lens.classList.remove('swap'); }; if (bw.complete) done(); else { bw.onload = done; setTimeout(done, 600); } }, 220); }
        shown = idx;
      } bw.alt = T('In black and white, then colour: ', 'بالأبيض والأسود، ثم بالألوان: ') + p[lang];
      btns.forEach(function (b, i) { b.textContent = D.bus.pairs[i][lang]; b.classList.toggle('on', i === idx); b.setAttribute('aria-pressed', String(i === idx)); });
    }
    lab(show);
    function set(x, y, r) { lens.style.setProperty('--lx', x); lens.style.setProperty('--ly', y); if (r != null) lens.style.setProperty('--lr', r); }
    lens.addEventListener('pointermove', function (e) { if (all || e.pointerType !== 'mouse') return; var r = lens.getBoundingClientRect(); set(((e.clientX - r.left) / r.width * 100).toFixed(1) + '%', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%', '22%'); });
    lens.addEventListener('pointerleave', function (e) { if (!all && e.pointerType === 'mouse') set(null, null, '0%'); });
    var touch = null;
    function at(e) { var r = lens.getBoundingClientRect(); return [((e.clientX - r.left) / r.width * 100).toFixed(1) + '%', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%']; }
    lens.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' || all) return; touch = { x: e.clientX, y: e.clientY, drag: false, open: lens.style.getPropertyValue('--lr') === '150%' }; });
    lens.addEventListener('pointermove', function (e) {
      if (!touch || e.pointerType === 'mouse') return;
      if (!touch.drag && Math.abs(e.clientX - touch.x) + Math.abs(e.clientY - touch.y) > 8) { touch.drag = true; lens.classList.add('dragging'); }
      if (touch.drag) { var q = at(e); set(q[0], q[1], '28%'); }
    });
    function touchEnd(e) {
      if (!touch) return; var t = touch; touch = null; lens.classList.remove('dragging');
      if (t.drag) { set(null, null, '0%'); return; }
      if (e.type !== 'pointerup') return; var q = at(e); set(q[0], q[1], t.open ? '0%' : '150%');
    }
    lens.addEventListener('pointerup', touchEnd); lens.addEventListener('pointercancel', touchEnd);
    $('#lensToggle').addEventListener('click', function () {
      all = !all; this.setAttribute('aria-pressed', String(all)); this.classList.toggle('on', all); set('50%', '50%', all ? '150%' : '0%');
      var t = $('.t', this); t.setAttribute('data-en', all ? 'Back to black and white' : 'Show it all in colour'); t.setAttribute('data-ar', all ? 'أعِد الإطار إلى الأبيض والأسود' : 'اعرض الإطار بالألوان'); t.textContent = t.getAttribute('data-' + lang);
    });
  })();

  function slider(cmp, hint) {
    var knob = $('.knob', cmp), drag = false, p = 50;
    function set(x) { p = clamp(x, 2, 98); cmp.style.setProperty('--p', p + '%'); knob.setAttribute('aria-valuenow', String(Math.round(p))); }
    function fromE(e) { var r = cmp.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); }
    cmp.addEventListener('pointerdown', function (e) { drag = true; cmp.setPointerCapture(e.pointerId); fromE(e); });
    cmp.addEventListener('pointermove', function (e) { if (drag) fromE(e); });
    cmp.addEventListener('pointerup', function () { drag = false; }); cmp.addEventListener('pointercancel', function () { drag = false; });
    knob.addEventListener('keydown', function (e) {
      var k = e.key; if (k === 'ArrowLeft' || k === 'ArrowDown') { set(p - 4); e.preventDefault(); } if (k === 'ArrowRight' || k === 'ArrowUp') { set(p + 4); e.preventDefault(); }
      if (k === 'Home') { set(2); e.preventDefault(); } if (k === 'End') { set(98); e.preventDefault(); }
    });
    if (hint && !reduce) new IntersectionObserver(function (es, ob) {
      if (!es[0].isIntersecting) return; ob.disconnect();
      var keys = [[0, 50], [600, 30], [1300, 70], [1900, 50]], t0 = null;
      (function step(now) { if (drag) return; if (t0 == null) t0 = now; var t = now - t0;
        for (var i = 0; i < keys.length - 1; i++) if (t <= keys[i + 1][0]) { var a = keys[i], b = keys[i + 1], u = easeIO((t - a[0]) / (b[0] - a[0])); set(lerp(a[1], b[1], u)); requestAnimationFrame(step); return; }
        set(50); })(performance.now());
    }, { threshold: 0.6 }).observe(cmp);
  }
  var cmp = $('#cmp'); $('.raw', cmp).src = D.pair.a; $('.dir', cmp).src = D.pair.b; slider(cmp, true);
  (function () {
    var vc = $('#vcmp'); slider(vc, true);
    var a = $('.raw', vc), b = $('.dir', vc), on = !reduce, btn = $('#vfxPlay');
    MM.add(a, { src: D.vfx.a, poster: D.vfx.poster, pair: true }); MM.add(b, { src: D.vfx.b, poster: D.vfx.poster, pair: true });
    function sync() { if (Math.abs(a.currentTime - b.currentTime) > 0.08) b.currentTime = a.currentTime; }
    a.addEventListener('timeupdate', sync); a.addEventListener('seeked', sync);
    function start() { MM.play(a); MM.play(b); } function stop() { MM.stop(a); MM.stop(b); }
    function label() { var t = $('.t', btn); t.setAttribute('data-en', on ? 'Pause' : 'Play'); t.setAttribute('data-ar', on ? 'إيقاف مؤقت' : 'تشغيل'); t.textContent = t.getAttribute('data-' + lang); btn.setAttribute('aria-pressed', String(on)); }
    btn.addEventListener('click', function () { on = !on; on ? start() : stop(); label(); }); label();
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) { MM.load(a); MM.load(b); if (on) start(); } else stop(); }, { threshold: 0.35 }).observe(vc);
  })();

  var PL = { el: $('#player'), v: $('#pVideo'), list: [], i: 0, last: null };
  function mmss(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function groupOf(f) { return f.group || 'ai'; }
  function filmsIn(g) { return D.films.filter(function (f) { return groupOf(f) === g; }); }
  function blockList(g) { return g === 'ai' ? filmsIn('ai') : filmsIn('edit').concat(filmsIn('motion')); }
  function counted(n, en1, enN, arN, arS) { return T(n + ' ' + (n === 1 ? en1 : enN), n + ' ' + (n >= 3 && n <= 10 ? arN : arS)); }
  function numParts(n) {
    var unit = n >= 1e6 ? 'M' : n >= 1e3 ? 'K' : '', v = unit === 'M' ? n / 1e6 : unit === 'K' ? n / 1e3 : n;
    var d = unit ? (v >= 100 ? 0 : v >= 10 ? 1 : 2) : 0, r = +v.toFixed(d);
    return { v: r, d: String(r).indexOf('.') < 0 ? 0 : String(r).split('.')[1].length, unit: unit };
  }
  function numVal(p, v) {
    var s = v.toFixed(p.d); if (lang !== 'ar') return s + p.unit;
    var pl = +s === Math.round(+s) && +s >= 3 && +s <= 10;
    return s + (p.unit === 'M' ? (pl ? ' ملايين' : ' مليون') : p.unit === 'K' ? (pl ? ' آلاف' : ' ألف') : '');
  }
  function numWord(kind) { return kind === 'views' ? T('views', 'مشاهدة') : T('subscribers', 'مشترك'); }
  function numText(p, v, kind) { return numVal(p, v) + ' ' + numWord(kind); }
  var nums = [];
  function numEl(tag, cls, n, kind) {
    var e = doc.createElement(tag); e.className = cls; e.setAttribute('dir', 'auto');
    var nv = doc.createElement('span'), nw = doc.createElement('span'); nv.className = 'nv'; nw.className = 'nw';
    e.appendChild(nv); e.appendChild(doc.createTextNode(' ')); e.appendChild(nw); e._nv = nv;
    var p = numParts(n); e._p = p; e._kind = kind; e._shown = p.v; nums.push(e);
    lab(function () { nv.textContent = numVal(p, e._shown); nw.textContent = numWord(kind); });
    return e;
  }
  function countUp(list) {
    if (reduce) return;
    var t0 = null;
    list.forEach(function (e) { e._shown = 0; e._nv.textContent = numVal(e._p, 0); });
    (function step(now) {
      if (t0 === null) t0 = now; var k = clamp((now - t0) / 1300, 0, 1), u = 1 - Math.pow(1 - k, 3);
      list.forEach(function (e) { e._shown = k < 1 ? e._p.v * u : e._p.v; e._nv.textContent = numVal(e._p, e._shown); });
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }

  function filmCard(f) {
    var b = doc.createElement('button'); b.type = 'button'; b.className = 'film-card tilt' + (f.wide ? ' wide' : '') + (f.vert ? ' vert' : '');
    b.innerHTML = '<span class="media"><img class="fc-bg" alt="" loading="lazy" decoding="async" src="' + f.poster + '"><img class="fc-img" alt="" loading="lazy" decoding="async" src="' + f.poster + '"><i class="play" aria-hidden="true"></i><em class="fc-dur" dir="ltr">' + mmss(f.dur) + '</em></span>' +
      '<span class="card-cap"><span class="tag"></span><span class="card-title"></span></span>';
    b.setAttribute('data-cursor', 'Play'); b.setAttribute('data-cursor-ar', 'شغّل');
    lab(function () {
      $('.tag', b).textContent = f['kind_' + lang]; $('.card-title', b).textContent = f[lang];
      b.setAttribute('aria-label', T('Play with sound: ', 'شغّل بالصوت: ') + f[lang]);
    });
    if (f.pos) $$('img', b).forEach(function (im) { im.style.objectPosition = f.pos; });  // vertical films fill their tile; the player still shows the whole 9:16 frame
    b.addEventListener('click', function () { PL.list = blockList(groupOf(f)); openPlayer(PL.list.indexOf(f)); });  // previous / next stay inside the block
    return b;
  }
  $$('[data-films]').forEach(function (grid) {
    filmsIn(grid.getAttribute('data-films')).forEach(function (f, k) { var c = filmCard(f); c.style.setProperty('--d', (k * .05).toFixed(2) + 's'); grid.appendChild(c); });
  });

  function ytHref(v) { return 'https://www.youtube.com/watch?v=' + v.id; }
  function ytLink(a, url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  function ytCard(v, lead) {
    var a = doc.createElement('a'); a.className = 'film-card tilt yt' + (lead ? ' yt-lead-card' : ''); ytLink(a, ytHref(v));
    a.innerHTML = '<span class="media"><img class="fc-img" alt="" loading="' + (lead ? 'eager' : 'lazy') + '" decoding="async" src="' + v.poster + '"><i class="play" aria-hidden="true"></i><em class="fc-dur" dir="ltr">' + mmss(v.dur) + '</em></span>' +
      '<span class="card-cap"><span class="tag"></span><span class="card-title"></span></span>';
    $('.card-cap', a).appendChild(numEl(lead ? 'b' : 'span', lead ? 'yt-views big' : 'yt-views', v.views, 'views'));
    a.setAttribute('data-cursor', 'YouTube'); a.setAttribute('data-cursor-ar', 'يوتيوب');
    lab(function () {
      $('.tag', a).textContent = v['ch_' + lang] + ' · ' + T('YouTube', 'يوتيوب'); $('.card-title', a).textContent = v[lang];
      a.setAttribute('aria-label', T('Opens on YouTube: ', 'يفتح على يوتيوب: ') + v[lang] + T(', ', '، ') + v['ch_' + lang]);
    });
    return a;
  }
  function ytChannel(c) {
    var a = doc.createElement('a'); a.className = 'yt-ch'; ytLink(a, c.url);
    a.innerHTML = '<img alt="" loading="lazy" decoding="async" width="56" height="56" src="' + c.img + '"><span><b></b></span>';
    $('span', a).appendChild(numEl('small', 'yt-subs', c.subs, 'subs'));
    lab(function () { $('b', a).textContent = c[lang]; a.setAttribute('aria-label', T('Opens the channel on YouTube: ', 'يفتح القناة على يوتيوب: ') + c[lang]); });
    return a;
  }
  var YT = D.youtube, ytSec = $('#youtube');
  YT.videos.forEach(function (v) { (v.lead ? $('#ytLead') : $('#ytGrid')).appendChild(ytCard(v, v.lead)); });
  YT.channels.forEach(function (c) { $('#ytBoard').appendChild(ytChannel(c)); });  // already ordered by subscribers
  lab(function () {
    $$('[data-yt-read]').forEach(function (p) { p.textContent = YT[(p.getAttribute('data-yt-read') === 'subs' ? 'subs_read_' : 'read_') + lang]; });
    $('[data-yt-intro]').textContent = YT['intro_' + lang];
  });
  if (!reduce) {
    var nio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; nio.unobserve(e.target); countUp([e.target]); });
    }, { threshold: .6 });
    nums.forEach(function (e) { if (ytSec.contains(e)) nio.observe(e); });
  }

  (function () {
    var ai = filmsIn('ai'), ed = filmsIn('edit'), mo = filmsIn('motion'), vids = YT.videos;
    var DOOR = {
      ai: { pics: ai.slice(0, 3).map(function (f) { return f.poster; }), line: function () { return counted(ai.length, 'film', 'films', 'أفلام', 'فيلمًا'); } },
      yt: { pics: vids.filter(function (v) { return !v.lead; }).slice(0, 3).map(function (v) { return v.poster; }), line: function () { return counted(YT.channels.length, 'channel', 'channels', 'قنوات', 'قناة'); } },
      edit: { pics: [ed[1].poster, mo[0].poster, ed[3].poster], line: function () { return counted(ed.length, 'edit', 'edits', 'أعمال مونتاج', 'عملًا') + ' · ' + counted(mo.length, 'motion', 'motion', 'أفلام موشن', 'فيلم موشن'); } }
    };
    $$('.door').forEach(function (door) {
      var cfg = DOOR[door.getAttribute('data-door')], box = $('.door-pic', door), i = 0, timer = null;
      function small(p, w) { return p.replace(/\/([^\/]+)\.jpg$/, '/s/$1-' + w + '.jpg'); }
      function feed(im) { if (im._src) { im.srcset = small(im._src, 320) + ' 320w, ' + small(im._src, 720) + ' 720w'; im.src = small(im._src, 720); im._src = null; } }
      var imgs = cfg.pics.map(function (src, k) { var im = doc.createElement('img'); im.alt = ''; im.decoding = 'async'; im.sizes = '(max-width:640px) 120px, (max-width:1100px) 46vw, 600px'; im._src = src; if (!k) { im.className = 'on'; feed(im); } box.appendChild(im); return im; });
      lab(function () { $('.door-c', door).textContent = cfg.line(); });
      function next() { imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on'); }
      function start(ms) { if (reduce || timer || imgs.length < 2) return; imgs.forEach(feed); next(); timer = setInterval(next, ms); }
      function stop() { clearInterval(timer); timer = null; }
      if (fine) {
        door.addEventListener('pointerenter', function () { start(1100); }); door.addEventListener('pointerleave', stop);
        door.addEventListener('focus', function () { start(1100); }); door.addEventListener('blur', stop);
      } else if (!reduce) {
        new IntersectionObserver(function (es) { if (es[0].isIntersecting) start(2600); else stop(); }, { threshold: .6 }).observe(door);
      }
    });
    var row = $('#doorsCh');
    YT.channels.slice(0, 3).forEach(function (c) { row.appendChild(ytChannel(c)); });
    var more = $('#doorsMore');
    lab(function () { var n = YT.channels.length - 3; more.textContent = T('+' + n + ' more', '+' + n + ' قنوات أخرى'); });
  })();

  function playerFill() {
    var f = PL.list[PL.i]; PL.v.pause(); PL.v.poster = f.poster; PL.v.src = (lang === 'ar' && f.src_ar) || f.src; PL.v.load();
    PL.el.classList.toggle('vertical', !!f.vert);
    $('#pTitle').textContent = f[lang]; /* the kind is isolated (FSI/PDI) so a Latin name at its end cannot pull the time into its run in Arabic; non-breaking spaces keep the time from wrapping alone */
    $('#pMeta').textContent = '⁨' + f['kind_' + lang] + '⁩ · ' + mmss(f.dur);
    $('#pCount').textContent = (PL.i + 1) + ' / ' + PL.list.length;
    PL.el.setAttribute('aria-label', T('Film player: ', 'مشغّل الأفلام: ') + f[lang]);
  }
  function openPlayer(i) {
    PL.i = Math.max(0, i); PL.last = doc.activeElement;
    clearTimeout(PL.closeT); PL.closeT = null;
    MM.playing.slice().forEach(function (v) { MM.stop(v); });
    PL.el.hidden = false; requestAnimationFrame(function () { PL.el.classList.add('open'); });
    if (lenis) lenis.stop(); else root.style.overflow = 'hidden';
    playerFill(); PL.v.focus({ preventScroll: true });
    var go = PL.v.play(); if (go && go.catch) go.catch(function () {});
  }
  function closePlayer() {
    if (PL.el.hidden) return; PL.v.pause(); PL.el.classList.remove('open');
    clearTimeout(PL.closeT);
    PL.closeT = setTimeout(function () { PL.closeT = null; PL.el.hidden = true; PL.v.removeAttribute('src'); PL.v.load(); if (lenis) lenis.start(); else root.style.overflow = ''; if (PL.last && PL.last.focus) PL.last.focus({ preventScroll: true }); }, reduce ? 0 : 350);
  }
  $('#pClose').addEventListener('click', closePlayer);
  function playerStep(d) { PL.i = (PL.i + d + PL.list.length) % PL.list.length; playerFill(); var go = PL.v.play(); if (go && go.catch) go.catch(function () {}); }
  $('#pPrev').addEventListener('click', function () { playerStep(-1); });
  $('#pNext').addEventListener('click', function () { playerStep(1); });
  $$('[data-pclose]').forEach(function (n) { n.addEventListener('click', closePlayer); });

  var V = { el: $('#viewer'), box: $('#vBox'), list: [], i: 0, open: false, last: null };
  var vVideo = null, vImg = doc.createElement('img');
  function vRect(it) {
    var w = it.w || 16, h = it.h || 9, mob = vw < 641, maxW = vw - (mob ? 24 : 120), maxH = vh - (mob ? 104 : 130), s = Math.min(maxW / w, maxH / h);
    return { left: (vw - w * s) / 2, top: (mob ? 12 : 24) + (maxH - h * s) / 2, width: w * s, height: h * s };
  }
  function vFill() {
    var it = V.list[V.i].item, r = vRect(it);
    V.box.style.left = r.left + 'px'; V.box.style.top = r.top + 'px'; V.box.style.width = r.width + 'px'; V.box.style.height = r.height + 'px';
    V.box.textContent = '';
    if (isVid(it)) {
      V.box.appendChild(vVideo || (vVideo = doc.createElement('video')));
      if (!vVideo._mm) MM.add(vVideo, {});
      MM.setSource(vVideo, it.src, it.poster || ''); MM.play(vVideo);
    } else { vImg.src = it.src; vImg.alt = it[lang]; V.box.appendChild(vImg); }
    V.box.classList.toggle('light', !!it.cut);
    $('#vCount').textContent = V.list.length > 1 ? (V.i + 1) + ' / ' + V.list.length : '';
    $('#vTitle').textContent = it[lang]; $('#vTag').textContent = it.tag ? it.tag[lang] : '';
    $('#vPrev').hidden = $('#vNext').hidden = V.list.length < 2;
    V.el.setAttribute('aria-label', T('Viewer: ', 'العارض: ') + it[lang]);
    return r;
  }
  function openViewer(entry, from, list) {
    V.list = list; V.i = Math.max(0, list.indexOf(entry)); V.last = doc.activeElement; V.open = true;
    V.el.hidden = false; if (lenis) lenis.stop(); else root.style.overflow = 'hidden';
    var r = vFill();
    if (!reduce && from) {
      var s = from.getBoundingClientRect(); V.box.style.transition = 'none';
      V.box.style.transform = 'translate(' + (s.left - r.left) + 'px,' + (s.top - r.top) + 'px) scale(' + (s.width / r.width) + ',' + (s.height / r.height) + ')';
      V.box.getBoundingClientRect(); V.box.style.transition = 'transform .7s cubic-bezier(.22,1,.36,1)'; V.box.style.transform = 'none';
    }
    requestAnimationFrame(function () { V.el.classList.add('open'); });
    $('#vClose').focus({ preventScroll: true });
  }
  function vGo(d) { V.i = (V.i + d + V.list.length) % V.list.length; V.box.style.transform = 'none'; vFill(); }
  function closeViewer() {
    if (!V.open) return; V.open = false; V.el.classList.remove('open');
    setTimeout(function () { V.el.hidden = true; if (vVideo) { MM.stop(vVideo); vVideo.removeAttribute('src'); vVideo.load(); } V.box.textContent = ''; V.box.style.transform = ''; if (lenis) lenis.start(); else root.style.overflow = ''; if (V.last && V.last.focus) V.last.focus({ preventScroll: true }); }, reduce ? 0 : 350);
  }
  $('#vClose').addEventListener('click', closeViewer);
  $('#vPrev').addEventListener('click', function () { vGo(-1); }); $('#vNext').addEventListener('click', function () { vGo(1); });
  $$('[data-vclose]').forEach(function (n) { n.addEventListener('click', closeViewer); });
  doc.addEventListener('keydown', function (e) {
    var dlg = V.open ? V.el : (!PL.el.hidden ? PL.el : null); if (!dlg) return;
    if (e.key === 'Escape') { e.preventDefault(); V.open ? closeViewer() : closePlayer(); return; }
    if (V.open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && V.list.length > 1) vGo((e.key === 'ArrowRight' ? 1 : -1) * (lang === 'ar' ? -1 : 1));
    if (e.key === 'Tab') { var f = $$('button:not([hidden]), video[controls]', dlg); var i = f.indexOf(doc.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });

  (function () {
    var vid = $('#crVideo'), tl = $('#crTl'); if (!vid || !tl) return;
    var lanes = $('.cr-lanes', tl), heads = $('.cr-heads', tl), ph = $('.cr-ph', tl), sc = $('.cr-scroll', tl), hear = $('.cr-hear', tl), tc = $('.cr-tc', tl), pp = $('.cr-pp', tl);
    var tip = doc.createElement('div'); tip.className = 'cr-tip'; tip.setAttribute('aria-hidden', 'true'); doc.body.appendChild(tip);
    var KIND = { Riser: ['Riser', 'رايزر'], Whoosh: ['Whoosh', 'ووش'], Click: ['Click', 'نقرة'], Burn: ['Film burn', 'حرق فيلم'], Flash: ['Flash', 'فلاش'] };
    var F = 632, FPS = 30, audio = [], last = '', raf = 0, drag = null;
    function pct(f) { return (f / F * 100) + '%'; }
    function p2(n) { return (n < 10 ? '0' : '') + n; }
    function tcOf(f) { return '01:00:' + p2(Math.floor(f / FPS)) + ':' + p2(f % FPS); }
    function el(tag, cls, parent) { var e = doc.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }
    function lane(name, cls) { el('div', cls, heads).innerHTML = '<b>' + name + '</b>'; var d = el('div', 'cr-lane ' + cls); lanes.insertBefore(d, ph); return d; }
    function build(TL) {
      F = TL.frames; FPS = TL.fps; lanes.setAttribute('aria-valuemax', String(Math.round(F / FPS)));
      var ruler = $('.cr-ruler', tl);
      for (var s = 0; s <= F / FPS; s++) {
        el('i', s % 5 ? '' : 'big', ruler).style.left = pct(s * FPS);
        if (s % 5 === 0) { var l = el('span', '', ruler); l.style.left = pct(s * FPS); l.textContent = '00:' + p2(s); }
      }
      TL.video.slice().reverse().forEach(function (tr) {
        var ln = lane(tr.t, 'v');
        if (tr.t === 'V1') {
          el('div', 'cr-strip', ln).style.backgroundImage = 'url(' + tl.getAttribute('data-strip') + ')';
          tr.clips.forEach(function (c) { el('div', c[1] - c[0] <= 2 ? 'cr-flash' : 'cr-cut', ln).style.left = pct(c[0]); });
        } else tr.clips.forEach(function (c) {
          var d = el('div', 'cr-clip vc', ln), t = el('span', '', d); d.style.left = pct(c[0]); d.style.width = pct(c[1] - c[0]);
          lab(function () { t.textContent = T('End card', 'الختام'); });
          d._info = function () { return [T('End card', 'لوحة الختام'), T('Logo', 'الشعار'), c[0]]; };
        });
      });
      var count = {};
      TL.audio.forEach(function (tr) {
        var ln = lane(tr.t, 'a');
        tr.clips.forEach(function (c) {
          var k2 = 'k-' + c[3].toLowerCase(), d = el('div', 'cr-clip ac ' + k2, ln), pk = c[4], n = pk.length, top = [], bot = [], kd = KIND[c[3]] || [c[3], c[3]];
          count[c[3]] = (count[c[3]] || 0) + 1;
          d.style.left = pct(c[0]); d.style.width = pct(c[1] - c[0]);
          for (var k = 0; k < n; k++) { var y = (+pk[k]) / 9 * 4.6; top.push(k + ',' + (5 - y).toFixed(2)); bot.unshift(k + ',' + (5 + y).toFixed(2)); }
          d.innerHTML = '<svg viewBox="0 0 ' + Math.max(1, n - 1) + ' 10" preserveAspectRatio="none" aria-hidden="true"><polygon points="' + top.concat(bot).join(' ') + '"/></svg>';
          if (c[1] - c[0] > 60) el('span', '', d).textContent = c[2];
          d._info = function () { return [c[2], T(kd[0], kd[1]), c[0]]; };
          audio.push({ el: d, s: c[0], e: c[1], n: c[2], k: k2 });
        });
      });
      var legend = $('.cr-legend', tl);
      Object.keys(KIND).forEach(function (k) {
        if (!count[k]) return;
        var kk = k.toLowerCase(), b = el('button', 'k-' + kk, legend), name = doc.createElement('em');
        b.type = 'button'; b.setAttribute('aria-pressed', 'false');
        el('i', '', b); b.appendChild(name); el('b', '', b).textContent = count[k];
        lab(function () { name.textContent = T(KIND[k][0], KIND[k][1]); });
        b.addEventListener('click', function () {
          var on = tl.getAttribute('data-focus') !== kk;
          if (on) tl.setAttribute('data-focus', kk); else tl.removeAttribute('data-focus');
          $$('button', legend).forEach(function (x) { x.setAttribute('aria-pressed', String(on && x === b)); });
        });
      });
      draw();
    }
    function draw() {
      var f = Math.min(F - 1, Math.floor(vid.currentTime * FPS + 0.001)), on = [], kinds = [];
      ph.style.left = pct(f); tc.textContent = tcOf(f);
      lanes.setAttribute('aria-valuenow', String(Math.round(f / FPS))); lanes.setAttribute('aria-valuetext', tcOf(f));
      audio.forEach(function (a) { var x = f >= a.s && f < a.e; a.el.classList.toggle('on', x); if (x && on.indexOf(a.n) < 0) { on.push(a.n); kinds.push(a.k); } });
      if (on.join('|') !== last) {
        last = on.join('|'); $$('span', hear).forEach(function (e) { hear.removeChild(e); });
        on.slice(0, 5).forEach(function (n, i) { el('span', kinds[i], hear).textContent = n; });
      }
      if (!vid.paused && sc.scrollWidth > sc.clientWidth) {
        var x = ph.offsetLeft + heads.offsetWidth;
        if (x > sc.scrollLeft + sc.clientWidth - 40 || x < sc.scrollLeft + heads.offsetWidth) sc.scrollLeft = x - 80;
      }
    }
    function loop() { draw(); raf = vid.paused ? 0 : requestAnimationFrame(loop); }
    function state() {
      tl.classList.toggle('is-playing', !vid.paused);
      $('#crPlayer').classList.toggle('on', !vid.paused || vid.currentTime > 0);
      pp.setAttribute('aria-label', vid.paused ? T('Play', 'تشغيل') : T('Pause', 'إيقاف مؤقت'));
      if (!vid.paused && !raf) raf = requestAnimationFrame(loop);
    }
    function play() { vid.muted = false; var p = vid.play(); if (p && p.catch) p.catch(function () {}); }
    function toggle() { if (vid.paused) play(); else vid.pause(); }
    $('#crBig').addEventListener('click', play); pp.addEventListener('click', toggle); vid.addEventListener('click', toggle);
    ['play', 'pause', 'ended', 'seeked'].forEach(function (ev) { vid.addEventListener(ev, state); });
    vid.addEventListener('seeked', draw); lab(state);
    doc.addEventListener('play', function (e) { var v = e.target; if (v !== vid && v.tagName === 'VIDEO' && !v.muted) vid.pause(); }, true);
    new IntersectionObserver(function (es) { if (!es[0].isIntersecting && !vid.paused) vid.pause(); }).observe($('#craft'));
    var near = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; near.disconnect();
      fetch(tl.getAttribute('data-src')).then(function (r) { return r.json(); }).then(build).catch(function () { tl.classList.add('no-data'); });
    }, { rootMargin: '800px 0px' });
    near.observe(tl);

    function seekX(cx) { var r = lanes.getBoundingClientRect(); vid.currentTime = clamp((cx - r.left) / r.width, 0, 1) * F / FPS; draw(); }
    lanes.addEventListener('pointerdown', function (e) {
      tip.classList.remove('on');
      drag = { x: e.clientX, y: e.clientY, mouse: e.pointerType === 'mouse', play: !vid.paused, moved: false };
      if (drag.mouse) { e.preventDefault(); vid.pause(); lanes.setPointerCapture(e.pointerId); seekX(e.clientX); }
    });
    lanes.addEventListener('pointermove', function (e) {
      if (drag) { if (drag.mouse) seekX(e.clientX); else if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 8) drag.moved = true; return; }
      var c = e.pointerType === 'mouse' && e.target.closest && e.target.closest('.cr-clip');
      if (!c || !c._info) { tip.classList.remove('on'); return; }
      var inf = c._info(); tip.textContent = inf[0]; el('small', '', tip).textContent = inf[1] + ' · ' + tcOf(inf[2]);
      tip.style.transform = 'translate(' + Math.min(e.clientX + 14, vw - tip.offsetWidth - 8) + 'px,' + (e.clientY + 14) + 'px)'; tip.classList.add('on');
    });
    function up(e) { if (!drag) return; var d = drag; drag = null; if (!d.mouse && !d.moved && e.type === 'pointerup') seekX(e.clientX); if (d.mouse && d.play) play(); }
    lanes.addEventListener('pointerup', up); lanes.addEventListener('pointercancel', up);
    lanes.addEventListener('pointerleave', function () { tip.classList.remove('on'); });
    lanes.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); vid.currentTime = clamp(vid.currentTime + (e.key === 'ArrowRight' ? 1 : -1), 0, F / FPS); draw(); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); }
    });

  })();

  function copyText(text) {
    function legacy() { try { var ta = doc.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; doc.body.appendChild(ta); ta.select(); var ok = doc.execCommand('copy'); doc.body.removeChild(ta); return ok; } catch (e) { return false; } }
    if (!navigator.clipboard || !isSecureContext) return Promise.resolve(legacy());
    return Promise.race([navigator.clipboard.writeText(text).then(function () { return true; }, legacy), new Promise(function (r) { setTimeout(function () { r(legacy()); }, 1200); })]);
  }
  var pick = { type: null, style: null };
  $$('.brief .chips').forEach(function (g) {
    var name = g.getAttribute('data-name');
    $$('.chip', g).forEach(function (c) { c.addEventListener('click', function () { var on = c.getAttribute('aria-pressed') === 'true'; $$('.chip', g).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); c.setAttribute('aria-pressed', String(!on)); pick[name] = on ? null : c; buildMsg(); }); });
  });
  function message() {
    var co = $('#company').value.trim(), idea = $('#idea').value.trim();
    var type = pick.type && pick.type.getAttribute('data-v-' + lang), style = pick.style && pick.style.getAttribute('data-v-' + lang);
    var unsure = pick.type && pick.type.getAttribute('data-v-en') === 'Not sure yet', m;
    if (pick.type && /footage/.test(pick.type.getAttribute('data-v-en'))) style = null;  // their own footage: no generation style
    if (lang === 'ar') {
      m = 'مرحبًا، ' + (co ? 'أتواصل معك من ' + co + '. ' : '') + 'أودّ الحديث عن ' + (unsure || !type ? 'مشروع' + (unsure ? ' لم أحدد نوعه بعد' : '') : type) + (style ? ' بأسلوب ' + style : '') + '.';
      if (idea) m += ' الفكرة: ' + idea;
    } else {
      var what = unsure || !type ? 'a project' + (unsure ? " (I'm not sure of the type yet)" : '') : (/^[aeiou]/i.test(type) ? 'an ' : 'a ') + type;
      m = 'Hi, ' + (co ? "I'm reaching out from " + co + '. ' : '') + "I'd like to talk about " + what + (style ? ' in a ' + style + ' style' : '') + '.'; if (idea) m += ' Idea: ' + idea;
    }
    return m;
  }
  var waBtn = $('#waBtn');
  function buildMsg() { var m = message(); $('#msgPreview').textContent = m; waBtn.href = WA_URL + '?text=' + encodeURIComponent(m); waBtn.target = '_blank'; waBtn.rel = 'noopener'; }
  lab(buildMsg);
  ['#company', '#idea'].forEach(function (s) { $(s).addEventListener('input', buildMsg); });
  $('#brief').addEventListener('submit', function (e) { e.preventDefault(); });
  lab(function () {
    var hello = encodeURIComponent(T('Hi, I’d like to talk about a project.', 'مرحبًا، أودّ الحديث عن مشروع.'));
    $$('a[data-wa]').forEach(function (a) { a.href = WA_URL + '?text=' + hello; a.target = '_blank'; a.rel = 'noopener'; });
  });

  var menu = $('#menu'), menuBtn = $('#menuBtn'), mT = null;
  function openMenu() { clearTimeout(mT); menu.hidden = false; menu.getBoundingClientRect(); menu.classList.add('open'); menuBtn.setAttribute('aria-expanded', 'true'); if (lenis) lenis.stop(); setTimeout(function () { var a = $('.menu-panel a', menu); if (a) a.focus({ preventScroll: true }); }, 60); }
  function closeMenu(silent) { if (menu.hidden) return; menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); if (lenis && !V.open) lenis.start(); mT = setTimeout(function () { menu.hidden = true; }, reduce ? 0 : 400); if (!silent) menuBtn.focus({ preventScroll: true }); }
  menuBtn.addEventListener('click', function () { menu.classList.contains('open') ? closeMenu() : openMenu(); });
  $$('[data-close]', menu).forEach(function (n) { n.addEventListener('click', function () { closeMenu(); }); });
  $$('a[data-wa]', menu).forEach(function (a) { a.addEventListener('click', function () { closeMenu(true); }); });
  doc.addEventListener('keydown', function (e) {
    if (menu.hidden) return;
    if (e.key === 'Escape') closeMenu();
    if (e.key === 'Tab') { var f = [menuBtn].concat($$('.menu-panel a', menu)); var i = f.indexOf(doc.activeElement); if (i === -1 || (e.shiftKey && i === 0) || (!e.shiftKey && i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
  });

  var FIRST = 35, LAST = 90, frames = [], step = vw < 641 ? 2 : 1, wanted = [];
  for (var f = FIRST; f <= LAST; f += step) wanted.push(f);
  var order = [], seen = {};
  [8, 4, 2, 1].forEach(function (s, pass) { wanted.forEach(function (n, k) { if (k % s === 0 && !seen[n]) { seen[n] = pass + 1; order.push(n); } }); });
  var firstPass = order.filter(function (n) { return seen[n] <= 2; }).length, loadedFirst = 0;
  var canvas = $('#seq'), ctx = canvas.getContext('2d'), drawn = -1;
  (function loadFrames() {
    var i = 0, active = 0;
    function next() { while (active < 6 && i < order.length) (function (n) { active++; var im = new Image(); im.decoding = 'async';
      im.onload = function () { frames[n] = im; if (seen[n] <= 2) loadedFirst++; active--; drawn = -1; next(); };
      im.onerror = function () { if (seen[n] <= 2) loadedFirst++; active--; next(); };
      im.src = 'assets/frames/f_' + pad3(n) + '.jpg'; })(order[i++]); }
    next();
  })();
  var loader = $('#loader'), introDone = false, inertEls = [$('#main'), $('.top'), $('.foot'), $('.sticky-wa')];
  function finishIntro() {
    if (introDone) return; introDone = true;
    loader.classList.add('out');
    setTimeout(function () { root.classList.add('intro-done'); $('#heroTitle').classList.add('in'); }, reduce ? 0 : 250);
    setTimeout(function () { loader.hidden = true; inertEls.forEach(function (n) { n.inert = false; }); if (lenis) lenis.start(); }, reduce ? 0 : 950);
    try { sessionStorage.setItem('seen', '1'); } catch (e) {}
  }
  var back = false; try { back = sessionStorage.getItem('seen') === '1'; } catch (e) {}
  if (reduce) { root.classList.add('no-loader', 'intro-done'); loader.hidden = true; introDone = true; $('#heroTitle').classList.add('in'); }
  else {
    inertEls.forEach(function (n) { n.inert = true; }); if (lenis) lenis.stop(); scrollTo(0, 0);
    var DUR = back ? 600 : 1500, t0 = null, fontsOk = false, num = $('#loaderNum');
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { fontsOk = true; }); setTimeout(function () { fontsOk = true; }, 2000);
    function tick() {
      if (introDone) return;
      var now = performance.now();  // not the rAF timestamp: after a blocked main thread it is the stale frame start
      if (t0 === null) t0 = now;
      var real = (loadedFirst + (fontsOk ? 1 : 0)) / (firstPass + 1), t = clamp((now - t0) / DUR, 0, 1);
      var shown = Math.min(easeIO(t), real);
      var n = Math.floor(shown * 100); num.textContent = pad3(n); loader.style.setProperty('--lp', shown.toFixed(3));
      if (n >= 100 || now - t0 > 6000) { setTimeout(finishIntro, 160); return; }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    $('#loaderSkip').addEventListener('click', finishIntro);
    loader.addEventListener('click', finishIntro);
    doc.addEventListener('keydown', function (e) { if (!introDone && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); finishIntro(); } });
  }

  var M = { secs: [], hero: null, world: null };
  var heroEl = $('.hero'), worldEl = $('#world02');
  function sizeCanvas() { var r = $('.hero-card-in').getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(r.width * d); canvas.height = Math.round(r.height * d); drawn = -1; }
  function measure(full) {
    vw = innerWidth; vh = innerHeight;
    M.hero = { top: docTop(heroEl), h: heroEl.offsetHeight };
    M.world = { top: docTop(worldEl), h: worldEl.offsetHeight };
    M.secs = $$('main > section[data-theme], footer[data-theme]').map(function (s) { var t = docTop(s); return { el: s, top: t, bottom: t + s.offsetHeight, theme: s.getAttribute('data-theme') }; });
    M.start = $('#start'); M.startTop = docTop(M.start); M.startBottom = M.startTop + M.start.offsetHeight; M.footTop = docTop($('.foot'));
    sizeCanvas(); buildTrail(full); lastY = -1;
  }

  root.setAttribute('data-theme', 'paper'); root.style.setProperty('--bg', EBColour.THEME.paper);
  var fade = EBColour.fader({
    reduced: reduce,
    apply: function (f) {
      root.style.setProperty('--bg', f.bg);
      ['ink', 'muted', 'tone', 'tone2'].forEach(function (k) {
        var val = k === 'tone' || k === 'tone2' ? f[k] : f.ink;
        if (val) root.style.setProperty('--' + k, val); else root.style.removeProperty('--' + k);
      });
      if (f.swap && root.getAttribute('data-theme') !== f.theme) root.setAttribute('data-theme', f.theme);
    }
  });
  function colourStory(y) {
    var cur = EBColour.sceneAt(M.secs, y, vh), th = cur.theme;
    if (cur.el === heroEl && heroP > 0.72) th = 'peachtint';
    fade.want(th, performance.now());
  }

  var trail = $('#trail'), tPath = $('#trailPath'), tDot = $('#trailDot'), tTable = [], tW = 0;
  function buildTrail(full) {
    if (reduce) return; var main = $('#main'), H = main.offsetHeight, W = main.clientWidth;
    trail._top = docTop(main);
    if (!full && W === tW && Math.abs(H - (trail._h || 0)) < 4) return;
    var key = [W, H, vh, Math.round(docTop($('#directed')) - trail._top)].join('/');
    if (key === trail._key) return; trail._key = key; tW = W; trail._h = H;
    trail.style.height = H + 'px'; trail.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var mt = docTop(main), wr = $('#doors .wrap'), g = wr ? wr.getBoundingClientRect().left + parseFloat(getComputedStyle(wr).paddingLeft) : W * .05, seed = 7;
    g = clamp(g, 14, 120);
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    function gx(s) { var o = g * (.3 + rnd() * .36); return s ? o : W - o; }
    var y0 = docTop($('#directed')) - mt + vh * .25, y1 = H - 80, side = 0, x = gx(0), y = y0 - 200, dd = 'M' + x.toFixed(1) + ' ' + y.toFixed(1);
    function seg(nx, ny, k) { var dy = (ny - y) * k; dd += ' C' + x.toFixed(1) + ' ' + (y + dy).toFixed(1) + ' ' + nx.toFixed(1) + ' ' + (ny - dy).toFixed(1) + ' ' + nx.toFixed(1) + ' ' + ny.toFixed(1); x = nx; y = ny; }
    function down(to) { while (to - y > 1) seg(gx(side), to - y > 900 ? y + 420 + rnd() * 260 : to, .33); }
    var secs = $$('#main > section');
    for (var i = 1; i < secs.length; i++) {
      var b = docTop(secs[i]) - mt; if (b < y0 + 240 || b > y1 - 240) continue;
      var up = Math.min(parseFloat(getComputedStyle(secs[i - 1]).paddingBottom) || 0, 120) * .8, dn = Math.min(parseFloat(getComputedStyle(secs[i]).paddingTop) || 0, 120) * .8;
      if (up + dn < 56) continue;
      down(b - up); side = 1 - side; seg(gx(side), b + dn, .55);
    }
    down(y1);
    tPath.setAttribute('d', dd);
    var L = tPath.getTotalLength(), N = 600, my = -1e9; tTable = [];
    for (var j = 0; j <= N; j++) { var pt = tPath.getPointAtLength(L * j / N); my = Math.max(my, pt.y); tTable.push([my, j / N, pt.x, pt.y]); }
    tPath.style.strokeDasharray = L.toFixed(1); trail._L = L; trail._top = docTop(main); trail.classList.add('ready');
  }
  function trailUpdate(y) {
    if (reduce || !tTable.length) return; var target = y + vh * .62 - trail._top, lo = 0, hi = tTable.length - 1;
    while (lo < hi) { var mid = (lo + hi) >> 1; if (tTable[mid][0] < target) lo = mid + 1; else hi = mid; }
    var e = tTable[lo], fr = lo === 0 && target < e[0] ? 0 : e[1];
    tPath.style.strokeDashoffset = ((1 - fr) * trail._L).toFixed(1); tDot.setAttribute('cx', e[2].toFixed(1)); tDot.setAttribute('cy', e[3].toFixed(1));
    trail.classList.toggle('live', fr > .002 && fr < .999);
  }

  var bar = $('.progress i'), heroCopy = $('.hero-copy'), heroCh = $('.hero-chapter'), hcs = $$('.hc'), cue = $('.hero-cue'), hn1 = $('.hn1'), hn2 = $('.hn2'), card = $('#heroCard'), fcount = $('#fcount'), sticky = $('.sticky-wa');
  var heroP = 0, fT = FIRST, fC = FIRST, lastY = -1, chap = 0, stickyUp = false;
  function onScroll(y) {
    var h = root.scrollHeight - vh; bar.style.transform = 'scaleX(' + (h > 0 ? clamp(y / h, 0, 1) : 0).toFixed(4) + ')';
    if (!reduce) {
      heroP = clamp((y - M.hero.top) / Math.max(1, M.hero.h - vh), 0, 1); fT = FIRST + heroP * (LAST - FIRST);
      var fade = smooth(.03, .14, heroP);
      heroCopy.style.opacity = (1 - fade).toFixed(3); heroCopy.style.transform = 'translate3d(0,' + (-fade * 36).toFixed(1) + 'px,0)'; heroCopy.style.display = fade > .99 ? 'none' : '';
      cue.style.opacity = (1 - smooth(0, .05, heroP)).toFixed(3);
      heroCh.classList.toggle('show', heroP > .16 && heroP < .995);
      var sp = heroP * vw * (vw < 641 ? .02 : .09) * (lang === 'ar' ? -1 : 1);
      hn1.style.transform = 'translate3d(' + (-sp).toFixed(1) + 'px,0,0)'; hn2.style.transform = 'translate3d(' + sp.toFixed(1) + 'px,0,0)';
      card.style.setProperty('--cs', (1 - heroP * .05).toFixed(4));
      var wz = clamp((y + vh - M.world.top) / (M.world.h + vh), 0, 1);
      worldEl.style.setProperty('--z', smooth(.25, .9, wz).toFixed(3));
    }
    colourStory(y); trailUpdate(y);
    var mid = y + vh * .5;
    if (vw < 641 && lastY >= 0) { if (y > lastY + 2) stickyUp = false; else if (y < lastY - 2) stickyUp = true; } else if (vw >= 641) stickyUp = true;
    var stShow = stickyUp && y > M.hero.top + M.hero.h - vh * .6 && !(mid > M.startTop - vh * .2 && mid < M.startBottom) && y + vh < M.footTop + vh * .4;
    if (stShow !== sticky._on) { sticky._on = stShow; sticky.classList.toggle('show', stShow); sticky.tabIndex = stShow ? 0 : -1; sticky.setAttribute('aria-hidden', String(!stShow)); }
  }

  var tilt = { x: 0, y: 0, tx: 0, ty: 0 };
  if (fine && !reduce) { heroEl.addEventListener('pointermove', function (e) { tilt.tx = e.clientX / vw - .5; tilt.ty = e.clientY / vh - .5; }); heroEl.addEventListener('pointerleave', function () { tilt.tx = tilt.ty = 0; }); }
  function nearest(n) { if (frames[n]) return n; for (var d = 1; d < 60; d++) { if (frames[n - d]) return n - d; if (frames[n + d]) return n + d; } return -1; }
  function heroTick(dt) {
    if (reduce || lastY > M.hero.top + M.hero.h + 60) return;
    var k = 1 - Math.pow(1 - .16, dt / 16.67); fC += (fT - fC) * k; if (Math.abs(fT - fC) < .01) fC = fT;
    var n = nearest(Math.round(fC));
    if (n > 0 && n !== drawn) { ctx.drawImage(frames[n], 0, 0, canvas.width, canvas.height); drawn = n; fcount.textContent = 'F ' + pad3(n) + ' / 090';
      var c = n < 67 ? 0 : 1; if (c !== chap) { chap = c; hcs.forEach(function (h, i) { h.classList.toggle('on', i === c); }); } }
    tilt.x += (tilt.tx - tilt.x) * k * .6; tilt.y += (tilt.ty - tilt.y) * k * .6;
    card.style.setProperty('--ry', (tilt.x * 7).toFixed(2) + 'deg'); card.style.setProperty('--rx', (-tilt.y * 6).toFixed(2) + 'deg');
  }

  var cursor = $('.cursor'), cLab = $('.cursor-label'), cur = { x: -99, y: -99, tx: -99, ty: -99 };
  if (fine && !reduce) {
    root.classList.add('has-cursor');
    doc.addEventListener('pointermove', function (e) { cur.tx = e.clientX; cur.ty = e.clientY; });
    doc.addEventListener('pointerover', function (e) { var el = e.target.closest && e.target.closest('[data-cursor]'); if (el) { cLab.textContent = lang === 'ar' ? el.getAttribute('data-cursor-ar') : el.getAttribute('data-cursor'); cursor.classList.add('big'); } else cursor.classList.remove('big'); });
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) / r.width * 12).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) / r.height * 8).toFixed(1) + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
    var tiltEl = null;
    doc.addEventListener('pointermove', function (e) {
      var el = e.target.closest && e.target.closest('.tilt');
      if (tiltEl && tiltEl !== el) { tiltEl.style.removeProperty('--rx'); tiltEl.style.removeProperty('--ry'); tiltEl.classList.remove('lit'); }
      tiltEl = el; if (!el) return; var r = el.getBoundingClientRect();
      el.style.setProperty('--rx', ((.5 - (e.clientY - r.top) / r.height) * 5).toFixed(2) + 'deg'); el.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 7).toFixed(2) + 'deg'); el.classList.add('lit');
    }, { passive: true });
  }

  var tp = performance.now();
  function loop(now) {
    var dt = Math.min(64, now - tp); tp = now;
    if (lenis) lenis.raf(now);
    var y = scrollY; if (y !== lastY && M.hero) { onScroll(y); lastY = y; }
    fade.tick(now); heroTick(dt);
    if (fine && !reduce) { var k = 1 - Math.pow(1 - .3, dt / 16.67); cur.x += (cur.tx - cur.x) * k; cur.y += (cur.ty - cur.y) * k; cursor.style.transform = 'translate3d(' + cur.x.toFixed(1) + 'px,' + cur.y.toFixed(1) + 'px,0)'; }
    requestAnimationFrame(loop);
  }

  $$('main > section').forEach(function (sec) { var k = 0; $$('.reveal, .reveal-img', sec).forEach(function (n) { n.style.setProperty('--d', (0.08 + (k++) * 0.07).toFixed(2) + 's'); }); });
  var rio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }); }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal, .reveal-img, [data-split]').forEach(function (n) { if (n.id === 'heroTitle') return; if (reduce) n.classList.add('in'); else rio.observe(n); });
  var lastPX = innerWidth / 2, lastPY = innerHeight / 2; addEventListener('pointermove', function (e) { lastPX = e.clientX; lastPY = e.clientY; }, { passive: true });
  $$('section[data-sig]').forEach(function (sec) {
    if (reduce) return; sec.classList.add('sig');
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sig = sec.getAttribute('data-sig');
        if (sig === 'iris') $$('.iris-in', sec).forEach(function (el) { var r = el.getBoundingClientRect(); el.style.setProperty('--ix', clamp((lastPX - r.left) / r.width * 100, 0, 100).toFixed(0) + '%'); el.style.setProperty('--iy', clamp((lastPY - r.top) / r.height * 100, 0, 100).toFixed(0) + '%'); });
        sec.classList.add('sig-on');
      });
    }, { threshold: .2 }).observe(sec);
  });
  var fan = $('#fan'); new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { fan.classList.add('open'); ob.disconnect(); } }, { threshold: .4 }).observe(fan);

  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  setLang(saved === 'ar' ? 'ar' : 'en', true);
  measure(true);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { measure(true); });
  addEventListener('load', function () { measure(true); });
  var rT = null, lastW = vw;
  addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { var w = innerWidth !== lastW; lastW = innerWidth; measure(w); }, 160); });
  if (window.ResizeObserver) { var mT2 = null, mH = 0; new ResizeObserver(function () { clearTimeout(mT2); mT2 = setTimeout(function () { var h = $('#main').offsetHeight; if (Math.abs(h - mH) > 3) { mH = h; measure(false); } }, 200); }).observe($('#main')); }
  requestAnimationFrame(loop);
  window.__mm = MM;
})();
