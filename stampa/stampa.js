/* ==========================================================================
   Invito da stampare. Riempie i testi da config.js e disegna le curve di
   livello come tracciati SVG (vettoriali: nitidi a qualsiasi risoluzione).
   Il rilievo è lo stesso generatore di varianti/topografica/topografica.js
   (stesso seme), esteso al formato verticale del foglio A5.
   ========================================================================== */
(function () {
  'use strict';

  var C = window.WEDDING;
  if (!C) return;

  /* --- Testi ------------------------------------------------------------- */
  // fronte scelto: ?fronte=foto / petrolio / mappa (o #foto, #petrolio, #mappa), altrimenti topografico.
  // Il cambio avviene nella pagina, senza ricaricarla: funziona anche aprendo il file dal disco.
  var choices = document.querySelectorAll('[data-choice]');
  function setFront(front) {
    document.documentElement.setAttribute('data-fronte', front);
    choices.forEach(function (a) {
      if (a.getAttribute('data-choice') === front) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
  var asked = /(?:[?&]fronte=|#)(foto|petrolio|mappa)\b/.exec(location.search + location.hash);
  // formato A6 (?formato=a6): solo il fronte "Foto con il logo", foglio ridotto in stampa.css
  // testi del retro più grandi: ?testi=110 (o 120) = +10% (+20%), stampa.css
  var testi = /[?&]testi=(\d{2,3})\b/.exec(location.search);
  if (testi) document.documentElement.style.setProperty('--testi', Math.min(150, Math.max(80, +testi[1])) / 100);
  var a6 = /[?&]formato=a6\b/i.test(location.search);
  if (a6) {
    document.documentElement.setAttribute('data-formato', 'a6');
    // con &abbondanza: 3 mm oltre il taglio per la tipografia (stampa.css)
    if (/[?&]abbondanza\b/i.test(location.search)) document.documentElement.setAttribute('data-abbondanza', '');
    var note = document.querySelector('[data-formato-nota]');
    if (note) note.innerHTML = '<strong>Invito da stampare</strong> · A6 (105 × 148 mm), fronte "Foto con il logo" e retro. ' +
      'Nella finestra di stampa: formato <b>A6</b>, margini <b>Nessuno</b>, <b>Grafica di sfondo</b> attiva, scala 100%.';
  }
  setFront(a6 ? 'mappa' : asked ? asked[1] : 'topo');
  choices.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      setFront(a.getAttribute('data-choice'));
      try { history.replaceState(null, '', a.href); } catch (err) { /* su file:// alcuni browser non lo permettono */ }
    });
  });

  // uno stesso slot può comparire su entrambi i fronti
  function slot(name, text) {
    document.querySelectorAll('[data-slot="' + name + '"]').forEach(function (el) { el.textContent = text; });
  }
  var d = C.data.split('-').map(Number);
  var day = new Date(d[0], d[1] - 1, d[2]);
  var luogo = C.luoghi[0];
  // "Via ..., Monticello Brianza (LC)" -> "Monticello Brianza"
  var town = luogo.indirizzo.split(',').pop().replace(/\(.*\)/, '').trim();

  slot('phrase', C.copertina.frase.replace(/!$/, ''));
  slot('town', town);
  slot('names', C.coppia.nome1 + ' e ' + C.coppia.nome2);
  slot('weekday', day.toLocaleDateString('it-IT', { weekday: 'long' }));
  slot('date', day.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }));
  // sotto il luogo: ora della cerimonia e da che ora sono attesi gli invitati (il programma è solo sul sito)
  slot('time', 'La cerimonia inizierà alle ore ' + C.ora);
  slot('arrival', C.arrivo ? 'Vi aspettiamo dalle ' + C.arrivo : '');
  slot('date-dots', C.data.split('-').reverse().join(' · '));
  document.querySelectorAll('[data-slot="names-lines"]').forEach(function (el) {
    [C.coppia.nome1, 'e', C.coppia.nome2].forEach(function (t, k) {
      var s = document.createElement('span');
      if (k === 1) s.className = 'amp';
      s.textContent = t;
      el.append(s);
    });
  });
  slot('venue', luogo.nome);
  slot('address', luogo.indirizzo);

  var r = C.rsvp.scadenza.split('-').map(Number);
  var rDay = r[2] === 1 ? '1°' : String(r[2]);
  var rDate = rDay + ' ' + new Date(r[0], r[1] - 1, r[2]).toLocaleDateString('it-IT', { month: 'long', year: 'numeric' });
  slot('rsvp', 'Vi chiediamo di confermare la vostra presenza entro il ' + rDate + '.');

  /* --- Curve di livello -------------------------------------------------- */
  var W = 600, H = 851; // proporzioni A5 (148 x 210)
  var seed = 20270611;
  function rnd() { // mulberry32
    seed = (seed + 0x6D2B79F5) | 0;
    var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  var perm = new Uint8Array(512), val = new Float32Array(256), i;
  for (i = 0; i < 256; i++) { perm[i] = i; val[i] = rnd(); }
  for (i = 255; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var tmp = perm[i]; perm[i] = perm[j]; perm[j] = tmp; }
  for (i = 0; i < 256; i++) perm[i + 256] = perm[i];

  function noise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var X = xi & 255, Y = yi & 255;
    var a = val[perm[perm[X] + Y]], b = val[perm[perm[X + 1] + Y]];
    var c = val[perm[perm[X] + Y + 1]], e = val[perm[perm[X + 1] + Y + 1]];
    return a + (b - a) * u + (c - a) * v + (a - b - c + e) * u * v;
  }
  function fbm(x, y, oct) {
    var s = 0, amp = .5, f = 1;
    for (var o = 0; o < oct; o++) { s += amp * noise(x * f, y * f); f *= 2.03; amp *= .5; }
    return s;
  }
  function height(x, y) {
    var wx = x + 90 * (fbm(x / 240 + 3.1, y / 240 + 7.7, 3) - .5);
    var wy = y + 90 * (fbm(x / 240 + 11.3, y / 240 + 1.9, 3) - .5);
    return fbm(wx / 165, wy / 165, 4);
  }

  var STEP = 4, NX = Math.ceil(W / STEP) + 1, NY = Math.ceil(H / STEP) + 1;
  var F = new Float32Array(NX * NY), lo = Infinity, hi = -Infinity, gx, gy;
  for (gy = 0; gy < NY; gy++) {
    for (gx = 0; gx < NX; gx++) {
      var h = height(gx * STEP, gy * STEP);
      F[gy * NX + gx] = h;
      if (h < lo) lo = h;
      if (h > hi) hi = h;
    }
  }

  function f1(n) { return Math.round(n * 10) / 10; }
  // marching squares (lati: 0 alto, 1 destra, 2 basso, 3 sinistra)
  var CASES = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[0, 1], [3, 2]], [[0, 2]], [[0, 3]],
    [[0, 3]], [[0, 2]], [[0, 3], [2, 1]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];
  var LEVELS = 26, minor = [], major = [], minorMid = [], majorMid = [];
  for (var lv = 1; lv < LEVELS; lv++) {
    var q = lo + (hi - lo) * lv / LEVELS, out = lv % 5 === 0 ? major : minor, mids = lv % 5 === 0 ? majorMid : minorMid;
    for (gy = 0; gy < NY - 1; gy++) {
      for (gx = 0; gx < NX - 1; gx++) {
        var tl = F[gy * NX + gx], tr = F[gy * NX + gx + 1], br = F[(gy + 1) * NX + gx + 1], bl = F[(gy + 1) * NX + gx];
        var segs = CASES[(tl > q ? 8 : 0) | (tr > q ? 4 : 0) | (br > q ? 2 : 0) | (bl > q ? 1 : 0)];
        if (!segs.length) continue;
        var x0 = gx * STEP, y0 = gy * STEP;
        var p = [
          [x0 + STEP * (q - tl) / (tr - tl), y0],
          [x0 + STEP, y0 + STEP * (q - tr) / (br - tr)],
          [x0 + STEP * (q - bl) / (br - bl), y0 + STEP],
          [x0, y0 + STEP * (q - tl) / (bl - tl)]
        ];
        for (var k = 0; k < segs.length; k++) {
          var A = p[segs[k][0]], B = p[segs[k][1]];
          out.push('M' + f1(A[0]) + ' ' + f1(A[1]) + 'L' + f1(B[0]) + ' ' + f1(B[1]));
          mids.push((A[0] + B[0]) / 2, (A[1] + B[1]) / 2);
        }
      }
    }
  }

  var grid = '';
  for (i = 50; i < W; i += 50) grid += 'M' + i + ' 0V' + H;
  for (i = 50; i < H; i += 50) grid += 'M0 ' + i + 'H' + W;

  var craters = '';
  for (i = 0; i < 30; i++) {
    var cx = rnd() * W, cy = rnd() * H, rr = 2 + rnd() * 7, rings = 1 + Math.floor(rnd() * 3);
    for (k = 0; k < rings; k++) {
      var R = f1(rr + k * 2.6);
      craters += 'M' + f1(cx - R) + ' ' + f1(cy) + 'a' + R + ' ' + R + ' 0 1 0 ' + (2 * R) + ' 0a' + R + ' ' + R + ' 0 1 0 ' + (-2 * R) + ' 0';
    }
  }

  var art = '<path class="tp-grid" stroke="currentColor" d="' + grid + '"/>' +
    '<path class="tp-min" stroke="currentColor" d="' + minor.join('') + '"/>' +
    '<path class="tp-maj" stroke="currentColor" d="' + major.join('') + '"/>' +
    '<path class="tp-crater" stroke="currentColor" d="' + craters + '"/>';

  // Retro: curve solo verso i bordi, il centro resta pulito per il testo. Ogni tratto ha un'opacità
  // secondo la distanza dal centro (ellisse 62% x 58%: nulla fino a 55% del raggio, piena al 100%),
  // in 10 gradini. Niente maschere né veli sfumati: nel PDF i lettori li disegnano in modi diversi
  // (riquadri su iPhone, ombre grigie in altri), mentre un'opacità fissa per tratto esce uguale ovunque.
  var BANDS = 10;
  function faded(segs, mids, cls, base) {
    var bands = [], b, n;
    for (n = 0; n < segs.length; n++) {
      var dx = (mids[2 * n] - W / 2) / (.62 * W), dy = (mids[2 * n + 1] - H / 2) / (.58 * H);
      var t = (Math.sqrt(dx * dx + dy * dy) - .55) / .45;
      if (t <= 0) continue;
      b = Math.min(BANDS - 1, Math.floor(t * BANDS));
      (bands[b] = bands[b] || []).push(segs[n]);
    }
    var html = '';
    for (b = 0; b < BANDS; b++) {
      if (!bands[b]) continue;
      var op = Math.round(base * (b + 1) / BANDS * 1000) / 1000;
      html += '<path class="' + cls + '" stroke="currentColor" style="stroke-opacity:' + op + '" d="' + bands[b].join('') + '"/>';
    }
    return html;
  }
  var backArt = faded(minor, minorMid, 'tpb-min', .45) + faded(major, majorMid, 'tpb-maj', .8);

  document.querySelectorAll('svg.topo').forEach(function (svgEl) {
    // il retro (data-mirror) è lo specchio del fronte: stessa carta, vista dall'altra parte
    svgEl.innerHTML = svgEl.hasAttribute('data-mirror') ? '<g transform="translate(' + W + ' 0) scale(-1 1)">' + backArt + '</g>' : art;
  });
})();
