/* Typing Games for TypingKarle — three mini games, no dependencies.
   Exposed as window.TypingKarleGames.open() and hooked to the dashboard card. */
(function () {
  'use strict';
  if (window.TypingKarleGames) return;

  var WORDS = {
    en: ('the and for you with home row keys type fast speed accuracy practice lesson ' +
      'keyboard finger press space shift letters words game score level bonus combo ' +
      'quick jump move type start finish ready steady focus rhythm flow clear clean ' +
      'exam paper timer result perfect target strike catch fall rise win play')
      .split(' '),
    hi: ('घर काम नाम राम फल जल कल बस घर से चल मन वन तन जन कमल कमल वरदान ' +
      'अपना सपना नया पुराना देश परिश्रम अभ्यास गति शुद्धता कंप्यूटर ' +
      'टाइपिंग अक्षर शब्द वाक्य समय परीक्षा परिणाम सफल लक्ष्य जीत खेल')
      .split(' '),
  };

  var BEST_KEYS = { rain: 'tkg-best-rain', sprint: 'tkg-best-sprint', keys: 'tkg-best-keys' };
  var lang = 'en';
  var layout = 'remington-gail';
  var overlay = null;
  var cleanup = null;
  var rafId = 0;

  // ---- Hindi keyboard layouts (layouts.js) ---------------------------------
  function layoutTable() {
    var all = window.TypingKarleLayouts || {};
    var l = all[layout];
    return l ? l.keys : null;
  }
  // physical key event -> Devanagari character for the active layout
  function mapKeyEvent(e) {
    if (lang !== 'hi') return null;
    var t = layoutTable();
    if (!t) return null;
    var k = e.key;
    if (!k || k.length !== 1) return null;
    if (t[k] !== undefined) return t[k];
    if (e.shiftKey && t[k.toUpperCase()] !== undefined) return t[k.toUpperCase()];
    return null;
  }
  // legacy layouts type the pre-base ि before its consonant -> normalise for matching
  function normalizeTyped(s) {
    var prev;
    do { prev = s; s = s.replace(/ि([\u0915-\u0939\u0958-\u095F])/g, '$1ि'); } while (s !== prev);
    return s;
  }

  function best(game) {
    var v = parseInt(localStorage.getItem(BEST_KEYS[game]) || '0', 10);
    return isNaN(v) ? 0 : v;
  }
  function saveBest(game, score) {
    if (score > best(game)) localStorage.setItem(BEST_KEYS[game], String(score));
  }
  function typeable(w) {
    if (lang !== 'hi') return true;
    var t = layoutTable();
    if (!t) return true;
    var chars = {};
    for (var k in t) chars[t[k]] = 1;
    for (var i = 0; i < w.length; i++) if (!chars[w[i]]) return false;
    return true;
  }

  function pick(exclude) {
    var pool = WORDS[lang].filter(typeable);
    if (!pool.length) pool = WORDS[lang];
    for (var i = 0; i < 12; i++) {
      var w = pool[Math.floor(Math.random() * pool.length)];
      if (w !== exclude && w.length > 1) return w;
    }
    return pool[0];
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  // ---------------------------------------------------------------- shell ---
  function build() {
    var root = el('div', 'tkg-overlay');
    root.innerHTML =
      '<div class="tkg-panel" role="dialog" aria-modal="true" aria-label="Typing Games">' +
      '  <div class="tkg-head">' +
      '    <span class="tkg-title">Typing Games</span><span class="tkg-beta">BETA</span>' +
      '    <span class="tkg-spacer"></span>' +
      '    <div class="tkg-lang">' +
      '      <button data-lang="en" class="on">English</button>' +
      '      <button data-lang="hi">हिंदी</button>' +
      '    </div>' +
      '    <div class="tkg-lay">' +
      '      <button data-layout="remington-gail" class="on">Remington GAIL</button>' +
      '      <button data-layout="inscript">InScript</button>' +
      '      <button data-layout="krutidev">Kruti Dev</button>' +
      '    </div>' +
      '    <button class="tkg-close" aria-label="Close games">✕</button>' +
      '  </div>' +
      '  <div class="tkg-body"></div>' +
      '</div>';
    return root;
  }

  function open() {
    if (overlay) return;
    overlay = build();
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    overlay.querySelector('.tkg-close').addEventListener('click', close);
    overlay.querySelectorAll('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.getAttribute('data-lang');
        overlay.querySelectorAll('[data-lang]').forEach(function (x) { x.classList.toggle('on', x === b); });
        overlay.querySelector('.tkg-panel').classList.toggle('hi', lang === 'hi');
        menu();
      });
    });
    overlay.querySelectorAll('[data-layout]').forEach(function (b) {
      b.addEventListener('click', function () {
        layout = b.getAttribute('data-layout');
        overlay.querySelectorAll('[data-layout]').forEach(function (x) { x.classList.toggle('on', x === b); });
        menu();
      });
    });
    overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', onGlobalKey);

    menu();
  }

  function onGlobalKey(e) {
    if (e.key === 'Escape') close();
  }

  function close() {
    if (cleanup) { cleanup(); cleanup = null; }
    cancelAnimationFrame(rafId);
    document.removeEventListener('keydown', onGlobalKey);
    document.body.style.overflow = '';
    if (overlay) overlay.remove();
    overlay = null;
  }

  function body() { return overlay.querySelector('.tkg-body'); }

  // ----------------------------------------------------------------- menu ---
  function menu() {
    if (cleanup) { cleanup(); cleanup = null; }
    cancelAnimationFrame(rafId);
    var b = body();
    b.innerHTML =
      '<div class="tkg-menu">' +
      card('rain', '🌧️', 'Word Rain', 'Words drop from the top. Type them before they hit the ground. 3 lives, speed climbs.') +
      card('sprint', '⚡', '60s Sprint', 'How many words can you clear in one minute? Live WPM and accuracy.') +
      card('keys', '🎯', 'Key Blaster', 'Single letters fall fast. Hit the right key to blast them away.') +
      '</div>';

    b.querySelectorAll('[data-game]').forEach(function (c) {
      c.addEventListener('click', function () {
        var g = c.getAttribute('data-game');
        if (g === 'rain') startRain();
        else if (g === 'sprint') startSprint();
        else startKeys();
      });
    });
  }

  function card(id, icon, title, desc) {
    var bs = best(id);
    return '<button class="tkg-card" data-game="' + id + '">' +
      '<span class="tkg-ico">' + icon + '</span>' +
      '<h3>' + esc(title) + '</h3>' +
      '<p>' + esc(desc) + '</p>' +
      (bs ? '<div class="tkg-best">Best: ' + bs + '</div>' : '') +
      '</button>';
  }

  function hudMarkup() {
    return '<div class="tkg-hud">' +
      '<span>Score <b data-score>0</b></span>' +
      '<span>Lives <b class="tkg-lives" data-lives>♥♥♥</b></span>' +
      '<span>Level <b data-level>1</b></span>' +
      '<span class="tkg-spacer"></span>' +
      '<button class="tkg-btn ghost" data-back>← Games</button>' +
      '</div>';
  }

  function wireBack() {
    var back = body().querySelector('[data-back]');
    if (back) back.addEventListener('click', menu);
  }

  // ------------------------------------------------------------ word rain ---
  function startRain() {
    var b = body();
    var hi = lang === 'hi' && !!layoutTable();
    b.innerHTML = hudMarkup() +
      '<div class="tkg-field" data-field></div>' +
      (hi
        ? '<div class="tkg-typebar"><div class="tkg-typed" data-typed><span class="tkg-caret"></span></div></div>' +
          '<div class="tkg-muted" style="margin-top:8px;font-size:12px">' +
          'Layout: <b>' + esc((window.TypingKarleLayouts[layout] || {}).label || '') + '</b> · Backspace se delete · Esc se band</div>'
        : '<div class="tkg-typebar">' +
          '  <input data-input autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Type the falling word…">' +
          '</div>');
    wireBack();

    var field = b.querySelector('[data-field]');
    var input = b.querySelector('[data-input]');
    var typedEl = b.querySelector('[data-typed]');
    var scoreEl = b.querySelector('[data-score]');
    var livesEl = b.querySelector('[data-lives]');
    var levelEl = b.querySelector('[data-level]');

    var words = [];
    var typed = '';
    var score = 0, lives = 3, level = 1, killed = 0, over = false;
    var last = performance.now(), spawnAt = 0;
    var W, H;

    function measure() { W = field.clientWidth; H = field.clientHeight; }
    measure();
    window.addEventListener('resize', measure);

    function renderTyped() {
      if (typedEl) typedEl.innerHTML = esc(typed) + '<span class="tkg-caret"></span>';
    }

    function spawn() {
      var text = pick();
      var node = el('div', 'tkg-word');
      node.dataset.text = text;
      node.innerHTML = '<span class="rest">' + esc(text) + '</span>';
      var w = node.offsetWidth || text.length * 10 + 24;
      var x = 12 + Math.random() * Math.max(10, W - w - 24);
      node.style.transform = 'translate(' + x + 'px, 0px)';
      field.appendChild(node);
      words.push({ node: node, text: text, x: x, y: -30, speed: 26 + level * 7 + Math.random() * 18 });
    }

    function paint() {
      var norm = hi ? normalizeTyped(typed) : typed.toLowerCase();
      words.forEach(function (w) {
        var t = w.text, n = norm.length;
        var ok = n && t.toLowerCase().indexOf(norm.toLowerCase()) === 0;
        w.node.innerHTML = ok
          ? '<span class="ok">' + esc(t.slice(0, n)) + '</span><span class="rest">' + esc(t.slice(n)) + '</span>'
          : '<span class="rest">' + esc(t) + '</span>';
        w.node.style.transform = 'translate(' + w.x + 'px, ' + w.y + 'px)';
      });
      renderTyped();
    }

    function loseLife(w) {
      lives--;
      livesEl.textContent = '♥♥♥'.slice(0, Math.max(0, lives));
      if (w) { field.removeChild(w.node); words.splice(words.indexOf(w), 1); }
      if (lives <= 0) end();
    }

    function end() {
      over = true;
      cancelAnimationFrame(rafId);
      saveBest('rain', score);
      b.innerHTML = '<div class="tkg-center">' +
        '<div class="tkg-big">' + score + '</div>' +
        '<div class="tkg-muted">points · ' + killed + ' words · best ' + best('rain') + '</div>' +
        '<div style="display:flex;gap:10px;margin-top:8px">' +
        '<button class="tkg-btn" data-again>Play again</button>' +
        '<button class="tkg-btn ghost" data-back>← Games</button></div></div>';
      b.querySelector('[data-again]').addEventListener('click', startRain);
      wireBack();
    }

    // compare what has been typed against the lowest matching word
    function check() {
      var norm = hi ? normalizeTyped(typed) : typed.trim().toLowerCase();
      if (!norm) return;
      var cand = null;
      words.forEach(function (w) {
        if (w.text.toLowerCase().indexOf(norm.toLowerCase()) === 0 && (!cand || w.y > cand.y)) cand = w;
      });
      if (cand && cand.text.toLowerCase() === norm.toLowerCase()) {
        killed++;
        score += 10 * cand.text.length + level * 5;
        scoreEl.textContent = score;
        cand.node.classList.add('hit');
        var dead = cand;
        setTimeout(function () { if (dead.node.parentNode) dead.node.parentNode.removeChild(dead.node); }, 200);
        words.splice(words.indexOf(dead), 1);
        typed = '';
        if (input) input.value = '';
        if (killed % 6 === 0) { level++; levelEl.textContent = level; }
      }
    }

    if (input) {
      input.addEventListener('input', function () {
        typed = input.value;
        check();
        paint();
      });
      input.focus();
    } else {
      window.addEventListener('keydown', onKey);
    }

    function onKey(e) {
      if (over) return;
      if (e.key === 'Escape') return;
      if (e.key === 'Backspace') {
        e.preventDefault();
        typed = Array.from(typed).slice(0, -1).join('');
        paint();
        return;
      }
      var ch = mapKeyEvent(e);
      if (ch == null) return;
      e.preventDefault();
      typed += ch;
      check();
      paint();
    }

    function frame(now) {
      if (over) return;
      var dt = Math.min(64, now - last) / 1000;
      last = now;
      spawnAt -= dt;
      if (spawnAt <= 0) { spawn(); spawnAt = Math.max(0.55, 1.35 - level * 0.09); }
      for (var i = words.length - 1; i >= 0; i--) {
        var w = words[i];
        w.y += w.speed * dt;
        if (w.y > H - 34) loseLife(w);
      }
      paint();
      if (!over) rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
    cleanup = function () {
      over = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measure);
      window.removeEventListener('keydown', onKey);
    };
  }

  // ---------------------------------------------------------- 60s sprint ---
  function startSprint() {
    var b = body();
    var hi = lang === 'hi' && !!layoutTable();
    b.innerHTML =
      '<div class="tkg-hud">' +
      '<span>Time <b data-time>60</b>s</span>' +
      '<span>Words <b data-words>0</b></span>' +
      '<span>WPM <b data-wpm>0</b></span>' +
      '<span>Accuracy <b data-acc>100</b>%</span>' +
      '<span class="tkg-spacer"></span>' +
      '<button class="tkg-btn ghost" data-back>← Games</button>' +
      '</div>' +
      '<div class="tkg-center" style="height:auto;padding:38px 20px">' +
      '  <div class="tkg-target" data-target></div>' +
      (hi
        ? '  <div class="tkg-typed" data-typed style="margin-top:16px;min-height:52px;width:min(420px,90%)"><span class="tkg-caret"></span></div>' +
          '  <div class="tkg-muted">Layout: <b>' + esc((window.TypingKarleLayouts[layout] || {}).label || '') + '</b> · Space/Enter se submit</div>'
        : '  <div class="tkg-muted">Type the word, then press <b>Space</b> or <b>Enter</b></div>' +
          '  <input data-input autocomplete="off" spellcheck="false" style="margin-top:14px;width:min(420px,90%);padding:12px 14px;font-size:18px;border-radius:12px;border:1.5px solid #cbd5e1;text-align:center;font-family:inherit;outline:none">') +
      '</div>';
    wireBack();

    var input = b.querySelector('[data-input]');
    var typedEl = b.querySelector('[data-typed]');
    var targetEl = b.querySelector('[data-target]');
    var timeEl = b.querySelector('[data-time]');
    var wordsEl = b.querySelector('[data-words]');
    var wpmEl = b.querySelector('[data-wpm]');
    var accEl = b.querySelector('[data-acc]');

    var current = pick();
    var started = performance.now();
    var wordsDone = 0, goodChars = 0, badChars = 0, over = false;
    var buffer = '';

    function render() {
      targetEl.innerHTML = esc(current);
      if (typedEl) typedEl.innerHTML = esc(buffer) + '<span class="tkg-caret"></span>';
    }

    function stat() {
      var secs = Math.min(60, (performance.now() - started) / 1000);
      var left = Math.max(0, 60 - secs);
      timeEl.textContent = left.toFixed(0);
      wordsEl.textContent = wordsDone;
      var wpm = secs > 1 ? Math.round((goodChars / 5) / (secs / 60)) : 0;
      wpmEl.textContent = wpm;
      var acc = goodChars + badChars ? Math.round(100 * goodChars / (goodChars + badChars)) : 100;
      accEl.textContent = acc;
      return left;
    }

    function finish() {
      over = true;
      clearInterval(timer);
      window.removeEventListener('keydown', onKey);
      var secs = Math.min(60, (performance.now() - started) / 1000) || 1;
      var wpm = Math.round((goodChars / 5) / (secs / 60));
      saveBest('sprint', wordsDone);
      b.innerHTML = '<div class="tkg-center">' +
        '<div class="tkg-big">' + wpm + ' WPM</div>' +
        '<div class="tkg-muted">' + wordsDone + ' words · accuracy ' + accEl.textContent + '% · best ' + best('sprint') + ' words</div>' +
        '<div style="display:flex;gap:10px;margin-top:10px">' +
        '<button class="tkg-btn" data-again>Play again</button>' +
        '<button class="tkg-btn ghost" data-back>← Games</button></div></div>';
      b.querySelector('[data-again]').addEventListener('click', startSprint);
      wireBack();
    }

    var timer = setInterval(function () { if (stat() <= 0) finish(); }, 200);

    function commit() {
      var val = hi ? normalizeTyped(buffer) : (input ? input.value : '').trim();
      if (!val) return;
      var target = current;
      if (val.toLowerCase() === target.toLowerCase()) {
        wordsDone++;
        goodChars += target.length + 1;
      } else {
        var a = val.toLowerCase(), t = target.toLowerCase(), good = 0;
        for (var i = 0; i < Math.min(a.length, t.length); i++) if (a[i] === t[i]) good++;
        goodChars += good;
        badChars += Math.max(0, a.length - good);
      }
      buffer = '';
      if (input) input.value = '';
      current = pick(current);
      render();
      stat();
    }

    function onKey(e) {
      if (over) return;
      if (e.key === 'Escape') return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); commit(); return; }
      if (e.key === 'Backspace') { e.preventDefault(); buffer = Array.from(buffer).slice(0, -1).join(''); render(); return; }
      var ch = mapKeyEvent(e);
      if (ch == null) return;
      e.preventDefault();
      buffer += ch;
      // live feedback + auto-commit when the word is complete
      if (normalizeTyped(buffer).toLowerCase() === current.toLowerCase()) { commit(); return; }
      render();
    }

    if (input) {
      input.addEventListener('keydown', function (e) {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); commit(); }
      });
      input.addEventListener('input', function () {
        var v = input.value;
        if (!v) { render(); return; }
        var okPrefix = current.toLowerCase().indexOf(v.toLowerCase()) === 0;
        targetEl.innerHTML = okPrefix
          ? '<span class="done">' + esc(current.slice(0, v.length)) + '</span>' + esc(current.slice(v.length))
          : '<span class="miss">' + esc(v) + '</span> ' + esc(current);
      });
      input.focus();
    } else {
      window.addEventListener('keydown', onKey);
    }

    render();
    cleanup = function () { over = true; clearInterval(timer); window.removeEventListener('keydown', onKey); };
  }

  // --------------------------------------------------------- key blaster ---
  function startKeys() {
    var b = body();
    b.innerHTML = hudMarkup() +
      '<div class="tkg-field" data-field></div>' +
      '<div class="tkg-muted" style="margin-top:10px;text-align:center">Press the key shown on each tile before it reaches the bottom.</div>';
    wireBack();

    var field = b.querySelector('[data-field]');
    var scoreEl = b.querySelector('[data-score]');
    var livesEl = b.querySelector('[data-lives]');
    var levelEl = b.querySelector('[data-level]');

    var tiles = [];
    var score = 0, lives = 3, level = 1, hits = 0, over = false;
    var last = performance.now(), spawnAt = 0;
    var W, H;
    var letters = 'asdfjklqweruiopzxcvm,.';

    function measure() { W = field.clientWidth; H = field.clientHeight; }
    measure();
    window.addEventListener('resize', measure);

    function spawn() {
      var ch = letters[Math.floor(Math.random() * letters.length)];
      var node = el('div', 'tkg-word');
      node.textContent = ch.toUpperCase();
      node.style.fontSize = '20px';
      var x = 12 + Math.random() * Math.max(10, W - 70);
      node.style.transform = 'translate(' + x + 'px, 0px)';
      field.appendChild(node);
      tiles.push({ node: node, ch: ch, x: x, y: -30, speed: 55 + level * 12 + Math.random() * 25 });
    }

    function end() {
      over = true;
      cancelAnimationFrame(rafId);
      saveBest('keys', score);
      b.innerHTML = '<div class="tkg-center">' +
        '<div class="tkg-big">' + score + '</div>' +
        '<div class="tkg-muted">points · ' + hits + ' keys · best ' + best('keys') + '</div>' +
        '<div style="display:flex;gap:10px;margin-top:8px">' +
        '<button class="tkg-btn" data-again>Play again</button>' +
        '<button class="tkg-btn ghost" data-back>← Games</button></div></div>';
      b.querySelector('[data-again]').addEventListener('click', startKeys);
      wireBack();
    }

    function onKey(e) {
      if (over) return;
      var k = e.key.toLowerCase();
      var hitIdx = -1;
      for (var i = 0; i < tiles.length; i++) {
        if (tiles[i].ch === k && (hitIdx < 0 || tiles[i].y > tiles[hitIdx].y)) hitIdx = i;
      }
      if (hitIdx < 0) return;
      e.preventDefault();
      var t = tiles[hitIdx];
      hits++;
      score += 10 + level * 2;
      scoreEl.textContent = score;
      t.node.classList.add('hit');
      setTimeout(function () { if (t.node.parentNode) t.node.parentNode.removeChild(t.node); }, 180);
      tiles.splice(hitIdx, 1);
      if (hits % 8 === 0) { level++; levelEl.textContent = level; }
    }

    function frame(now) {
      if (over) return;
      var dt = Math.min(64, now - last) / 1000;
      last = now;
      spawnAt -= dt;
      if (spawnAt <= 0) { spawn(); spawnAt = Math.max(0.4, 0.95 - level * 0.06); }
      for (var i = tiles.length - 1; i >= 0; i--) {
        var t = tiles[i];
        t.y += t.speed * dt;
        t.node.style.transform = 'translate(' + t.x + 'px, ' + t.y + 'px)';
        if (t.y > H - 34) {
          t.node.remove();
          tiles.splice(i, 1);
          lives--;
          livesEl.textContent = '♥♥♥'.slice(0, Math.max(0, lives));
          if (lives <= 0) { end(); return; }
        }
      }
      rafId = requestAnimationFrame(frame);
    }

    window.addEventListener('keydown', onKey);
    rafId = requestAnimationFrame(frame);
    cleanup = function () {
      over = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', measure);
    };
  }

  window.TypingKarleGames = { open: open, close: close };
})();
