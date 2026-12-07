(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MediaManager = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DEFAULTS = { maxPlaying: 3, maxElements: 24, playRatio: 0.35, pauseRatio: 0.1, nearMargin: '150% 150%', retryDelay: 1500, resumeDelay: 300 };

  function create(opt) {
    opt = opt || {};
    var cfg = {};
    Object.keys(DEFAULTS).forEach(function (k) { cfg[k] = opt[k] != null ? opt[k] : DEFAULTS[k]; });
    var doc = opt.document || document, IO = opt.IntersectionObserver || IntersectionObserver;
    var later = opt.setTimeout || setTimeout, cancel = opt.clearTimeout || clearTimeout;
    var reduced = !!opt.reduced, seq = 0;
    var MM = { cfg: cfg, playing: [], all: [] };

    function note(v, on) { if (opt.onChange) opt.onChange(v, on); }
    function drop(list, v) { var i = list.indexOf(v); if (i > -1) list.splice(i, 1); return i > -1; }

    MM.load = function (v) {
      var s = v._mm; if (s && s.near === false) return;
      var src = v.getAttribute('data-src');
      if (src && v.getAttribute('src') !== src) { v.preload = 'auto'; v.src = src; }
    };
    MM.unload = function (v) {
      var s = v._mm; if (!v.getAttribute('src')) return;
      MM.stop(v); v.removeAttribute('src'); v.preload = 'none';
      try { v.load(); } catch (e) {}
      if (s) { s.tries = 0; if (s.timer) { cancel(s.timer); s.timer = null; } }
    };
    MM.setSource = function (v, src, poster) {
      var s = v._mm; if (poster != null) v.poster = poster;
      v.setAttribute('data-src', src); if (s) { s.tries = 0; if (s.timer) { cancel(s.timer); s.timer = null; } }
      v.removeAttribute('src'); MM.load(v);
    };

    function attempt(v) {
      var s = v._mm; if (!s || !s.want) return;
      if (reduced && s.auto) return;
      if (!s.visible || s.near === false || doc.hidden) return;
      var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      drop(MM.playing, v); MM.playing.push(v); s.used = ++seq;
      while (MM.playing.length > cfg.maxPlaying) {
        var k = -1;
        for (var j = 0; j < MM.playing.length; j++) { var o = MM.playing[j]; if (o !== v && !(s.pair && o._mm.pair)) { k = j; break; } }
        if (k < 0) break;
        var old = MM.playing[k];
        if (old._mm.pair) MM.all.forEach(function (p) { if (p._mm.pair && p !== v) MM.stop(p); }); else MM.stop(old);
      }
    }
    MM.play = function (v) { var s = v._mm; if (!s) return; s.want = true; MM.load(v); attempt(v); };
    MM.stop = function (v) {
      var s = v._mm; if (s) s.want = false;
      try { v.pause(); } catch (e) {}
      drop(MM.playing, v); note(v, false);
    };

    function reload(v) {
      var s = v._mm; s.timer = null; var src = v.getAttribute('data-src'); if (!src) return;
      v.removeAttribute('src'); v.load(); v.src = src; v.load();
      if (s.want) attempt(v);
    }
    function retry(v, check) {
      var s = v._mm; if (s.tries > 0 || s.timer) return;
      s.timer = later(function () {
        if (check && !check()) { s.timer = null; return; }  /* stalled but recovered: no retry used */
        s.tries++; reload(v);
      }, cfg.retryDelay);
    }

    var near = new IO(function (es) {
      es.forEach(function (e) {
        var v = e.target, s = v._mm; if (!s) return;
        s.near = !!e.isIntersecting;
        if (s.near) { MM.load(v); attempt(v); } else MM.unload(v);
      });
    }, { rootMargin: cfg.nearMargin });
    var view = new IO(function (es) {
      es.forEach(function (e) {
        var v = e.target, s = v._mm; if (!s) return;
        var r = e.isIntersecting ? e.intersectionRatio : 0;
        if (r >= cfg.playRatio) { s.visible = true; if (s.auto) s.want = true; MM.load(v); attempt(v); }
        else if (r < cfg.pauseRatio) { s.visible = false; MM.stop(v); }
      });
    }, { threshold: [0, cfg.pauseRatio, cfg.playRatio, 0.6, 1] });

    function count() { return doc.querySelectorAll('video').length; }
    MM.trim = function () {
      while (count() > cfg.maxElements) {
        var pick = null;
        MM.all.forEach(function (v) { var s = v._mm; if (s.disposable && !s.want && v.paused !== false && (!pick || s.used < pick._mm.used)) pick = v; });
        if (!pick) return;
        MM.remove(pick);
      }
    };
    MM.remove = function (v) {
      var s = v._mm; MM.stop(v); near.unobserve(v); view.unobserve(v);
      if (s && s.timer) cancel(s.timer);
      v.removeAttribute('src'); try { v.load(); } catch (e) {}
      if (v.parentNode) v.parentNode.removeChild(v);
      drop(MM.all, v);
      if (s && s.onEvict) s.onEvict(v);
    };

    MM.add = function (v, o) {
      o = o || {};
      var s = v._mm = { want: false, auto: !!o.auto, visible: false, near: undefined, tries: 0, timer: null, disposable: !!o.disposable, onEvict: o.onEvict || null, pair: !!o.pair, used: ++seq };
      v._auto = s.auto;
      v.muted = true; v.loop = o.loop !== false; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
      if (o.src) v.setAttribute('data-src', o.src);
      if (o.poster) v.poster = o.poster;
      v.addEventListener('playing', function () { note(v, true); });
      v.addEventListener('error', function () { retry(v); });
      v.addEventListener('stalled', function () { retry(v, function () { return v.readyState < 2; }); });
      v.addEventListener('pause', function () {
        if (!s.want) { note(v, false); return; }
        if (reduced || doc.hidden) return;
        later(function () { if (s.want && v.paused && !doc.hidden) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }, cfg.resumeDelay);
      });
      MM.all.push(v);
      near.observe(v); view.observe(v);
      MM.trim();
      return v;
    };

    MM.audit = function () {
      return { noPoster: MM.all.filter(function (v) { return !v.poster && !v.getAttribute('poster'); }), playing: MM.playing.length, elements: count() };
    };
    return MM;
  }

  return { create: create, DEFAULTS: DEFAULTS };
});
