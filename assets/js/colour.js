(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EBColour = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var THEME = { paper: '#F3F2EC', lime: '#D1FE17', peachtint: '#F2D8CB', space: '#07121A', sand: '#DCCBA6', dusk: '#1C2633', pink: '#F5D5D8', skyw: '#EFE9DC', amber: '#2A1C10', bw: '#D8D8D3', noir: '#0A1C21', ink: '#0E0F11', charcoal: '#131517' };
  var DURATION = 600;

  function hex(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function rgb(c) { return 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')'; }
  function lum(c) { var f = function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); }
  function contrast(a, b) { var la = lum(a), lb = lum(b); return (Math.max(la, lb) + .05) / (Math.min(la, lb) + .05); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function bezier(x1, y1, x2, y2) {
    function at(s, a, b) { var i = 1 - s; return 3 * a * i * i * s + 3 * b * i * s * s + s * s * s; }
    function dx(s) { var i = 1 - s; return 3 * x1 * i * i + 6 * (x2 - x1) * i * s + 3 * (1 - x2) * s * s; }
    return function (t) {
      if (t <= 0) return 0; if (t >= 1) return 1;
      var s = t;
      for (var k = 0; k < 8; k++) { var err = at(s, x1, x2) - t; if (Math.abs(err) < 1e-7) return at(s, y1, y2); var d = dx(s); if (Math.abs(d) < 1e-6) break; s -= err / d; }
      var lo = 0, hi = 1; s = t;
      while (hi - lo > 1e-7) { if (at(s, x1, x2) < t) lo = s; else hi = s; s = (lo + hi) / 2; }
      return at(s, y1, y2);
    };
  }
  var ease = bezier(.65, 0, .35, 1);

  function whiteOn(c) { var L = lum(c); return (1.05 / (L + .05)) > ((L + .05) / .05); }

  function frame(from, to, t) {
    var e = ease(t), mix = [lerp(from[0], to[0], e), lerp(from[1], to[1], e), lerp(from[2], to[2], e)];
    var bg = [Math.round(mix[0]), Math.round(mix[1]), Math.round(mix[2])], white = whiteOn(bg);
    return { t: t, e: e, bg: bg, white: white, text: white ? '#FFFFFF' : '#000000', ratio: contrast(white ? [255, 255, 255] : [0, 0, 0], bg) };
  }

  function sceneAt(secs, y, vh) {
    var s = y + vh * 0.5, cur = secs[0];
    for (var i = 0; i < secs.length; i++) if (s >= secs[i].top) cur = secs[i];
    return cur;
  }

  function fader(opt) {
    var cur = hex(THEME[opt.start || 'paper']), from = cur, to = cur, t0 = 0, t = 1, theme = null, swapped = true;
    function paint(f, done) {
      opt.apply({
        bg: rgb(f.bg), theme: theme, done: done,
        ink: done ? null : f.text,
        tone: done ? null : (f.white ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.06)'),
        tone2: done ? null : (f.white ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.1)'),
        swap: swapped
      });
    }
    return {
      theme: function () { return theme; },
      want: function (th, now) {
        if (th === theme) return; theme = th; from = cur.slice(); to = hex(THEME[th]); t0 = now; swapped = false;
        if (opt.reduced) { cur = to.slice(); t = 1; swapped = true; paint({ bg: cur, white: false, text: '' }, true); } else t = 0;
      },
      tick: function (now) {
        if (t >= 1) return;
        t = Math.min(1, Math.max(0, (now - t0) / DURATION));
        var f = frame(from, to, t); cur = f.bg.slice();
        if (t >= 1) { swapped = true; paint(f, true); return; }
        if (f.e > .5) swapped = true;
        paint(f, false);
      }
    };
  }

  return { THEME: THEME, DURATION: DURATION, ease: ease, bezier: bezier, hex: hex, rgb: rgb, lum: lum, contrast: contrast, whiteOn: whiteOn, frame: frame, sceneAt: sceneAt, fader: fader };
});
