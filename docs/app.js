(function () {
  'use strict';

  var themes = window.THEMES || [];
  var KEYS = ['bg', 'pn', 'fg', 'ln', 'k', 'f', 's', 'n', 'p', 'c', 'ac', 'abt'];
  var SCHEDULE = [
    [300, 'Soft Dawn'], [480, 'Sky Blue'], [660, 'Sand'], [840, 'Old Paper'],
    [1020, 'Warm Ember'], [1140, 'Cozy'], [1260, 'Midnight Blue'], [1380, 'Black and Green']
  ];
  var byName = {};
  themes.forEach(function (t) { byName[t.label] = t; });

  var root = document.documentElement;
  var metaColor = document.querySelector('meta[name="theme-color"]');
  var $ = function (id) { return document.getElementById(id); };
  var el = {
    hh: $('hh'), mm: $('mm'), name: $('themeName'), mode: $('modeText'), follow: $('follow'),
    swatches: $('swatches'), scrub: $('scrub'), strip: $('strip'), track: $('track'),
    slot: $('slotText'), live: $('live'), grid: $('grid')
  };
  var state = { mode: 'clock', min: 0, pinned: null, lastName: '' };

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function fmt(m) { return pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60); }
  function nowMin() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }

  function slotAt(min) {
    var index = SCHEDULE.length - 1;
    for (var i = 0; i < SCHEDULE.length; i++) {
      if (SCHEDULE[i][0] <= min) { index = i; }
    }
    return index;
  }

  function slotRange(index) {
    var next = SCHEDULE[(index + 1) % SCHEDULE.length][0];
    return fmt(SCHEDULE[index][0]) + ' to ' + fmt(next);
  }

  function swatchHtml(t, keys) {
    return keys.map(function (k) { return '<i style="background:' + t[k] + '"></i>'; }).join('');
  }

  function applyTheme(t) {
    KEYS.forEach(function (k) { root.style.setProperty('--' + k, t[k]); });
    root.style.colorScheme = t.mode === 'Dark' ? 'dark' : 'light';
    if (metaColor) { metaColor.setAttribute('content', t.pn); }
  }

  function buildTrack() {
    var segments = [[0, SCHEDULE[0][0], 'Black and Green']];
    SCHEDULE.forEach(function (s, i) {
      var end = i + 1 < SCHEDULE.length ? SCHEDULE[i + 1][0] : 1440;
      segments.push([s[0], end, s[1]]);
    });
    el.track.innerHTML = '';
    segments.forEach(function (seg) {
      var t = byName[seg[2]];
      var d = document.createElement('div');
      d.className = 'seg';
      d.dataset.from = seg[0];
      d.dataset.to = seg[1];
      d.style.cssText = '--w:' + (seg[1] - seg[0]) + ';--sbg:' + t.bg + ';--sk:' + t.k + ';--sfg:' + t.fg;
      d.textContent = seg[1] - seg[0] >= 120 ? seg[2] : '';
      el.track.appendChild(d);
    });
  }

  function render() {
    if (state.mode !== 'scrub') { state.min = nowMin(); }
    var index = slotAt(state.min);
    var t = state.mode === 'pinned' ? byName[state.pinned] : byName[SCHEDULE[index][1]];
    applyTheme(t);

    el.hh.textContent = pad(Math.floor(state.min / 60));
    el.mm.textContent = pad(state.min % 60);
    el.name.textContent = t.label;
    el.swatches.innerHTML = swatchHtml(t, ['k', 'f', 's', 'n', 'p', 'ac']);
    el.slot.textContent = state.mode === 'pinned' ? t.mode + ' theme' : slotRange(index);
    el.follow.hidden = state.mode === 'clock';
    el.mode.textContent = state.mode === 'clock' ? 'Following your clock' : (state.mode === 'scrub' ? 'Previewing ' + fmt(state.min) : 'Previewing this theme');

    if (state.mode !== 'scrub') { el.scrub.value = state.min; }
    el.strip.style.setProperty('--pos', (state.min / 14.39).toFixed(3));
    el.scrub.setAttribute('aria-valuetext', fmt(state.min) + ', ' + t.label);

    Array.prototype.forEach.call(el.track.children, function (seg) {
      var on = state.mode !== 'pinned' && state.min >= Number(seg.dataset.from) && state.min < Number(seg.dataset.to);
      seg.classList.toggle('on', on);
    });
    Array.prototype.forEach.call(el.grid.querySelectorAll('.card'), function (card) {
      var same = card.dataset.theme === t.label;
      if (same) { card.setAttribute('data-on', ''); } else { card.removeAttribute('data-on'); }
      card.setAttribute('aria-pressed', state.mode === 'pinned' && same ? 'true' : 'false');
    });

    if (t.label !== state.lastName) {
      state.lastName = t.label;
      el.live.textContent = t.label + ' is on.';
    }
  }

  function buildGrid() {
    themes.forEach(function (t) {
      var li = document.createElement('li');
      li.dataset.mode = t.mode;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'card scope';
      b.dataset.theme = t.label;
      b.setAttribute('aria-pressed', 'false');
      b.style.cssText = KEYS.map(function (k) { return '--' + k + ':' + t[k]; }).join(';');
      b.innerHTML =
        '<span class="card-code">' +
        '<span class="cl"><span class="k">const</span> tea = <span class="f">brew</span>({</span>' +
        '<span class="cl">  <span class="p">sugar</span>: <span class="n">3</span>,</span>' +
        '<span class="cl">  <span class="p">leaves</span>: <span class="s">"mint"</span></span>' +
        '<span class="cl">});</span>' +
        '<span class="cl"><span class="c">// ready to serve</span></span>' +
        '</span>' +
        '<span class="card-foot"><span class="card-name">' + t.label + '</span>' +
        '<span class="swatches" aria-hidden="true">' + swatchHtml(t, ['k', 'f', 's', 'n']) + '</span>' +
        '<span class="card-meta">' + t.mode + '</span></span>';
      b.addEventListener('click', function () {
        state.mode = 'pinned';
        state.pinned = t.label;
        render();
      });
      li.appendChild(b);
      el.grid.appendChild(li);
    });
  }

  function bindFilters() {
    var buttons = document.querySelectorAll('.filters button');
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        Array.prototype.forEach.call(buttons, function (other) {
          other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
        });
        var want = btn.dataset.filter;
        Array.prototype.forEach.call(el.grid.children, function (li) {
          li.hidden = want !== 'all' && li.dataset.mode !== want;
        });
      });
    });
  }

  function bindTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        $(t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') { next = tabs[(i + 1) % tabs.length]; }
        if (e.key === 'ArrowLeft') { next = tabs[(i - 1 + tabs.length) % tabs.length]; }
        if (e.key === 'Home') { next = tabs[0]; }
        if (e.key === 'End') { next = tabs[tabs.length - 1]; }
        if (next) { e.preventDefault(); select(next); next.focus(); }
      });
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(area);
      if (ok) { resolve(); } else { reject(new Error('copy failed')); }
    });
  }

  function bindCopy() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-copy]');
      if (!btn) { return; }
      var original = btn.dataset.label || btn.textContent;
      btn.dataset.label = original;
      copyText(btn.getAttribute('data-copy')).then(function () {
        btn.textContent = 'Copied';
      }, function () {
        btn.textContent = 'Press Ctrl+C';
      }).then(function () {
        window.setTimeout(function () { btn.textContent = original; }, 1600);
      });
    });
  }

  el.scrub.addEventListener('input', function () {
    state.mode = 'scrub';
    state.min = Number(el.scrub.value);
    render();
  });
  el.follow.addEventListener('click', function () {
    state.mode = 'clock';
    render();
  });

  buildTrack();
  buildGrid();
  bindFilters();
  bindTabs();
  bindCopy();
  render();

  window.setInterval(function () { if (state.mode !== 'scrub') { render(); } }, 10000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && state.mode !== 'scrub') { render(); }
  });
})();
