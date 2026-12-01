/* Portafoglio digitale di Tania */
(function () {
  'use strict';

  var radice = document.documentElement;
  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var puntatoreFine = window.matchMedia('(pointer: fine)').matches;

  /* 1. Titolo: ogni lettera in un elemento, per farle salire una alla volta */
  document.querySelectorAll('[data-lettere]').forEach(function (riga) {
    var testo = riga.textContent.trim();
    var originale = document.createElement('span');
    originale.className = 'solo-lettori';
    originale.textContent = testo;

    var animato = document.createElement('span');
    animato.setAttribute('aria-hidden', 'true');

    var indice = Number(riga.getAttribute('data-inizio') || 0);
    var parole = testo.split(' ');
    parole.forEach(function (parola, k) {
      var contenitore = document.createElement('span');
      contenitore.className = 'parola';
      parola.split('').forEach(function (carattere) {
        var lettera = document.createElement('span');
        lettera.className = 'lettera';
        lettera.textContent = carattere;
        lettera.style.setProperty('--i', indice++);
        contenitore.appendChild(lettera);
      });
      animato.appendChild(contenitore);
      if (k < parole.length - 1) {
        animato.appendChild(document.createTextNode(' '));
        indice++;
      }
    });

    riga.textContent = '';
    riga.appendChild(originale);
    riga.appendChild(animato);
  });

  /* Avvio dell'animazione d'ingresso, dopo il caricamento dei caratteri */
  function avvia() { radice.classList.add('pronto'); }
  if (ridotto || !document.fonts || !document.fonts.ready) {
    avvia();
  } else {
    Promise.race([
      document.fonts.ready,
      new Promise(function (risolvi) { setTimeout(risolvi, 900); })
    ]).then(avvia);
  }

  /* 2. Barra di avanzamento nella testata */
  var testata = document.querySelector('.testata');
  function alScorrimento() {
    var massimo = radice.scrollHeight - window.innerHeight;
    var quota = massimo > 0 ? window.scrollY / massimo : 0;
    testata.style.setProperty('--p', Math.min(1, Math.max(0, quota)).toFixed(4));
  }
  window.addEventListener('scroll', alScorrimento, { passive: true });
  window.addEventListener('resize', alScorrimento);
  alScorrimento();

  /* 3. Bagliore e sfera che seguono il cursore */
  var bagliore = document.querySelector('.bagliore');
  var eroe = document.querySelector('.eroe');
  if (puntatoreFine && !ridotto) {
    var x = window.innerWidth / 2, y = window.innerHeight / 2;
    var bx = x, by = y;
    window.addEventListener('pointermove', function (e) {
      x = e.clientX;
      y = e.clientY;
      eroe.style.setProperty('--mx', ((x / window.innerWidth) - 0.5) * 2);
      eroe.style.setProperty('--my', ((y / window.innerHeight) - 0.5) * 2);
    }, { passive: true });
    (function giro() {
      bx += (x - bx) * 0.12;
      by += (y - by) * 0.12;
      bagliore.style.transform = 'translate3d(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px,0)';
      window.requestAnimationFrame(giro);
    })();
  } else {
    bagliore.style.transform = 'translate3d(' + (window.innerWidth * 0.7) + 'px,' + (window.innerHeight * 0.3) + 'px,0)';
  }

  /* 4. Conteggio delle percentuali */
  var percentuali = document.querySelectorAll('.percento');
  if (!ridotto) {
    percentuali.forEach(function (p) { p.textContent = '0%'; });
  }

  function conta(riga) {
    var p = riga.querySelector('.percento');
    var fine = Number(p.getAttribute('data-valore'));
    if (ridotto) { p.textContent = fine + '%'; return; }
    var durata = 1700;
    var inizio = null;
    function passo(t) {
      if (inizio === null) inizio = t;
      var avanzamento = Math.min((t - inizio) / durata, 1);
      var dolce = 1 - Math.pow(1 - avanzamento, 3);
      p.textContent = Math.round(fine * dolce) + '%';
      if (avanzamento < 1) window.requestAnimationFrame(passo);
    }
    window.setTimeout(function () { window.requestAnimationFrame(passo); }, 150 + Number(riga.style.getPropertyValue('--n')) * 120);
  }

  /* 5. Comparsa degli elementi allo scorrimento.
     Si osservano contenitori che non sono mai ritagliati, così la comparsa scatta sempre. */
  var daRivelare = document.querySelectorAll('[data-rivela]');
  function mostra(el) {
    el.classList.add('visibile');
    if (el.classList.contains('riga')) conta(el);
  }
  if (ridotto || !('IntersectionObserver' in window)) {
    daRivelare.forEach(mostra);
  } else {
    var osservatore = new IntersectionObserver(function (voci) {
      voci.forEach(function (voce) {
        if (!voce.isIntersecting) return;
        mostra(voce.target);
        osservatore.unobserve(voce.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    daRivelare.forEach(function (el) { osservatore.observe(el); });
  }

  /* 6. Voce di menu attiva */
  var collegamenti = document.querySelectorAll('.testata nav a');
  if ('IntersectionObserver' in window) {
    var sezioni = document.querySelectorAll('main section[id]');
    var attivo = new IntersectionObserver(function (voci) {
      voci.forEach(function (voce) {
        if (!voce.isIntersecting) return;
        collegamenti.forEach(function (a) {
          a.setAttribute('aria-current', a.getAttribute('href') === '#' + voce.target.id ? 'true' : 'false');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sezioni.forEach(function (s) { attivo.observe(s); });
  }

  /* 7. Schede che si inclinano seguendo il puntatore */
  if (puntatoreFine && !ridotto) {
    document.querySelectorAll('[data-inclina]').forEach(function (scheda) {
      scheda.addEventListener('pointermove', function (e) {
        var r = scheda.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        scheda.style.transform = 'perspective(900px) rotateY(' + (px * 7).toFixed(2) + 'deg) rotateX(' + (-py * 7).toFixed(2) + 'deg) translateY(-4px)';
      });
      scheda.addEventListener('pointerleave', function () {
        scheda.style.transform = '';
      });
    });
  }
})();
