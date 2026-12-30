/* ==========================================================================
   Il prossimo viaggio: carosello di foto nella sezione regalo (variante luce).
   Dati in config.js (regalo.viaggio). Gira dopo main.js: se la sezione regalo
   è stata tolta (nessun IBAN), non fa nulla.
   Si sfoglia col dito, trascinando le foto col mouse o trascinando la barra.
   Il passaggio alla foto successiva lo dà la fine dell'animazione del segmento
   di avanzamento: così pausa e ripresa restano allineate alla barra.
   ========================================================================== */
(function () {
  'use strict';

  var host = document.querySelector('[data-slot="trip"]');
  if (!host) return;
  var C = window.WEDDING;
  var v = C && C.regalo && C.regalo.viaggio;
  if (!document.getElementById('regalo') || !v || !v.attivo || !v.foto || !v.foto.length) { host.remove(); return; }

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var total = v.foto.length;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // <picture> con WebP e JPG (tools/ottimizza-foto.py). La foto riempie la cornice tagliando i lati,
  // quindi serve larga quanto altezza × rapporto (vedi --h in viaggio.css), anche se la cornice è più stretta.
  function picture(f) {
    var r = f.rapporto || 1;
    var sizes = '(min-width: 48rem) ' + Math.round(544 * r) + 'px, ' + Math.round(118 * r) + 'vw';
    var set = function (ext) { return f.larghezze.map(function (w) { return f.src + '-' + w + '.' + ext + ' ' + w + 'w'; }).join(', '); };
    var pic = el('picture');
    var source = el('source');
    source.type = 'image/webp';
    source.srcset = set('webp');
    source.sizes = sizes;
    var img = el('img');
    img.src = f.src + '-' + f.larghezze[0] + '.jpg';
    img.srcset = set('jpg');
    img.sizes = sizes;
    img.alt = f.alt || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    pic.append(source, img);
    return pic;
  }

  /* --- Costruzione ------------------------------------------------------ */
  host.classList.toggle('is-static', reduce);
  host.setAttribute('role', 'region');
  host.setAttribute('aria-roledescription', 'carosello');
  host.setAttribute('aria-label', (v.etichetta ? v.etichetta + ': ' : '') + v.meta);

  var head = el('div', 'trip__head');
  if (v.etichetta) head.append(el('p', 'eyebrow', v.etichetta));
  head.append(el('p', 'trip__dest', v.meta));

  var track = el('div', 'trip__track');
  track.tabIndex = 0;
  track.setAttribute('aria-label', 'Foto: scorri con le frecce');
  track.style.setProperty('--r-first', v.foto[0].rapporto || 1);
  track.style.setProperty('--r-last', v.foto[total - 1].rapporto || 1);

  var dots = el('ol', 'trip__dots');
  var slides = v.foto.map(function (f, i) {
    var fig = el('figure', 'trip__slide');
    fig.setAttribute('role', 'group');
    fig.setAttribute('aria-roledescription', 'foto');
    fig.setAttribute('aria-label', (i + 1) + ' di ' + total);
    fig.style.setProperty('--r', f.rapporto || 1);
    if (f.posizione) fig.style.setProperty('--pos', f.posizione);
    // nessun titolo sulla foto (scelta dell'utente): la didascalia resta solo per i lettori di schermo
    fig.append(picture(f));
    track.append(fig);

    var li = el('li');
    var dot = el('button', 'trip__dot');
    dot.type = 'button';
    dot.setAttribute('aria-label', 'Foto ' + (i + 1) + ': ' + (f.didascalia || ''));
    dot.append(el('span'));
    dot.addEventListener('click', function () { goTo(i); });
    li.append(dot);
    dots.append(li);
    return fig;
  });
  var dotButtons = dots.querySelectorAll('.trip__dot');

  var count = el('p', 'trip__count');
  count.setAttribute('aria-hidden', 'true');

  // niente frecce né pausa (scelta dell'utente): si sfoglia trascinando le foto o la barra
  var bar = el('div', 'trip__bar');
  bar.append(count, dots);

  host.append(head, track, bar);
  if (v.testo) host.append(el('p', 'trip__text', v.testo));

  /* --- Foto attiva ------------------------------------------------------ */
  var active = -1;
  function setActive(i) {
    if (i === active) return;
    active = i;
    slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    Array.prototype.forEach.call(dotButtons, function (d, k) {
      d.classList.toggle('is-done', k < i);
      if (k === i) {
        // l'animazione del segmento riparte da capo
        d.removeAttribute('aria-current');
        void d.offsetWidth;
        d.setAttribute('aria-current', 'true');
      } else {
        d.removeAttribute('aria-current');
      }
    });
    count.innerHTML = '<b>' + pad(i + 1) + '</b> / ' + pad(total);
  }

  // posizione della pista che mette al centro la foto k
  function leftFor(k) {
    var s = slides[k];
    return s.offsetLeft + s.offsetWidth / 2 - track.clientWidth / 2;
  }
  // la foto attiva è quella col centro più vicino al centro della pista
  function nearest() {
    var best = 0, dist = Infinity;
    slides.forEach(function (s, k) {
      var d = Math.abs(leftFor(k) - track.scrollLeft);
      if (d < dist) { dist = d; best = k; }
    });
    return best;
  }
  var ticking = false;
  track.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; setActive(nearest()); });
  }, { passive: true });

  function goTo(i) {
    track.scrollTo({ left: leftFor((i + total) % total), behavior: reduce ? 'auto' : 'smooth' });
  }

  /* --- Trascinamento ---------------------------------------------------- */
  // durante il trascinamento lo scroll-snap è spento (classe is-dragging), poi si aggancia alla foto più vicina
  var drag = null;
  function startDrag(e, kind) {
    drag = { kind: kind, id: e.pointerId, x: e.clientX, left: track.scrollLeft, from: active, moved: 0 };
    host.classList.add('is-dragging');
    hold('drag', true);
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* puntatore già rilasciato */ }
  }
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var target = nearest();
    // un trascinamento corto ma deciso sulle foto passa comunque alla foto accanto
    if (drag.kind === 'track' && target === drag.from && Math.abs(drag.moved) > 40) target = drag.from + (drag.moved < 0 ? 1 : -1);
    drag = null;
    host.classList.remove('is-dragging');
    hold('drag', false);
    goTo(Math.max(0, Math.min(total - 1, target)));
  }

  // foto: trascinamento col mouse (al dito ci pensa già lo scorrimento del browser)
  track.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button === 0) { e.preventDefault(); startDrag(e, 'track'); }
  });
  track.addEventListener('pointermove', function (e) {
    if (!drag || drag.kind !== 'track' || e.pointerId !== drag.id) return;
    drag.moved = e.clientX - drag.x;
    track.scrollLeft = drag.left - drag.moved;
  });
  track.addEventListener('dragstart', function (e) { e.preventDefault(); });

  // barra: la posizione del puntatore sceglie il punto della pista (anche a metà fra due foto)
  function scrub(e) {
    var r = dots.getBoundingClientRect();
    var t = Math.max(0, Math.min(total - 1, (e.clientX - r.left) / r.width * total - 0.5));
    var k = Math.floor(t), f = t - k;
    track.scrollLeft = k < total - 1 ? leftFor(k) + (leftFor(k + 1) - leftFor(k)) * f : leftFor(k);
  }
  dots.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault();
    startDrag(e, 'bar');
    scrub(e);
  });
  dots.addEventListener('pointermove', function (e) {
    if (drag && drag.kind === 'bar' && e.pointerId === drag.id) scrub(e);
  });
  [track, dots].forEach(function (node) {
    node.addEventListener('pointerup', endDrag);
    node.addEventListener('pointercancel', endDrag);
  });

  /* --- Scorrimento automatico ------------------------------------------- */
  // motivi di pausa: mouse sopra, fuoco da tastiera, tocco, trascinamento, fuori schermo, scheda nascosta
  var why = {};
  function hold(reason, on) {
    if (on) why[reason] = true; else delete why[reason];
    host.classList.toggle('is-paused', Object.keys(why).length > 0);
  }
  if (!reduce) {
    dots.addEventListener('animationend', function (e) {
      if (e.target.parentElement && e.target.parentElement.getAttribute('aria-current') === 'true') goTo(active + 1);
    });
    if (window.matchMedia && matchMedia('(hover: hover)').matches) {
      host.addEventListener('mouseenter', function () { hold('mouse', true); });
      host.addEventListener('mouseleave', function () { hold('mouse', false); });
    }
    host.addEventListener('focusin', function (e) {
      var keyboard = false;
      try { keyboard = e.target.matches(':focus-visible'); } catch (err) { keyboard = false; }
      if (keyboard) hold('focus', true);
    });
    host.addEventListener('focusout', function () { hold('focus', false); });
    var release;
    host.addEventListener('touchstart', function () { clearTimeout(release); hold('touch', true); }, { passive: true });
    host.addEventListener('touchend', function () { release = setTimeout(function () { hold('touch', false); }, 1500); }, { passive: true });
    document.addEventListener('visibilitychange', function () { hold('hidden', document.hidden); });
    if ('IntersectionObserver' in window) {
      hold('away', true);
      new IntersectionObserver(function (entries) {
        hold('away', !entries[0].isIntersecting);
      }, { threshold: 0.35 }).observe(track);
    }
  }

  setActive(0);
  // la prima foto al centro della pista (senza animazione), anche dopo una rotazione dello schermo
  var center = function () { track.scrollLeft = leftFor(active); };
  center();
  window.addEventListener('resize', center);
})();
