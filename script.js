/* Portafoglio digitale di Tania Giacoia */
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

    var indice = 0;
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

  /* 2. Menu: la sagoma nera scivola sulla voce attiva o sotto il puntatore */
  var menu = document.querySelector('.menu');
  var indicatore = menu.querySelector('.indicatore');
  var voci = Array.prototype.slice.call(menu.querySelectorAll('a'));
  var attiva = null;
  var sopra = false;

  function muovi(a) {
    if (!a) {
      indicatore.style.opacity = '0';
      voci.forEach(function (v) { v.classList.remove('sotto'); });
      return;
    }
    var m = menu.getBoundingClientRect();
    var r = a.getBoundingClientRect();
    indicatore.style.opacity = '1';
    indicatore.style.width = r.width + 'px';
    indicatore.style.transform = 'translateX(' + (r.left - m.left) + 'px)';
    voci.forEach(function (v) { v.classList.toggle('sotto', v === a); });
  }

  voci.forEach(function (a) {
    a.addEventListener('pointerenter', function () { muovi(a); });
    a.addEventListener('focus', function () { muovi(a); });
  });
  menu.addEventListener('pointerenter', function () { sopra = true; });
  menu.addEventListener('pointerleave', function () { sopra = false; muovi(attiva); });
  menu.addEventListener('focusout', function () { muovi(attiva); });

  /* Quale sezione è in vista: in fondo alla pagina vale sempre Contatti,
     anche se il piede di pagina è troppo basso per arrivare a metà schermo */
  var sezioniMenu = ['progetti', 'competenze', 'contatti'].map(function (id) {
    return document.getElementById(id);
  });

  function sezioneInVista() {
    var infondo = window.scrollY + window.innerHeight >= radice.scrollHeight - 6;
    if (infondo) return 'contatti';
    var linea = window.innerHeight * 0.45;
    var trovata = null;
    sezioniMenu.forEach(function (s) {
      if (s && s.getBoundingClientRect().top <= linea) trovata = s.id;
    });
    return trovata;
  }

  function aggiornaMenu() {
    var id = sezioneInVista();
    var a = id ? menu.querySelector('a[href="#' + id + '"]') : null;
    if (a === attiva) return;
    attiva = a;
    voci.forEach(function (v) { v.setAttribute('aria-current', v === a ? 'true' : 'false'); });
    if (!sopra) muovi(a);
  }

  /* 3. Barra di avanzamento in alto */
  var barra = document.querySelector('.avanzamento');
  var eroe = document.querySelector('.eroe');

  function alScorrimento() {
    var massimo = radice.scrollHeight - window.innerHeight;
    var quota = massimo > 0 ? window.scrollY / massimo : 0;
    barra.style.setProperty('--p', Math.min(1, Math.max(0, quota)).toFixed(4));
    aggiornaMenu();
  }
  window.addEventListener('scroll', alScorrimento, { passive: true });
  window.addEventListener('resize', function () { muovi(attiva); alScorrimento(); });
  alScorrimento();

  /* 4. Bagliore rosa che segue il cursore */
  var bagliore = document.querySelector('.bagliore');
  if (puntatoreFine && !ridotto) {
    var x = window.innerWidth / 2, y = window.innerHeight / 2;
    var bx = x, by = y;
    window.addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; }, { passive: true });
    (function giro() {
      bx += (x - bx) * 0.12;
      by += (y - by) * 0.12;
      bagliore.style.transform = 'translate3d(' + bx.toFixed(1) + 'px,' + by.toFixed(1) + 'px,0)';
      window.requestAnimationFrame(giro);
    })();
  } else {
    bagliore.style.transform = 'translate3d(' + (window.innerWidth * 0.75) + 'px,' + (window.innerHeight * 0.3) + 'px,0)';
  }

  /* 5. Comparsa degli elementi allo scorrimento.
     Si osservano contenitori che non sono mai ritagliati, così la comparsa scatta sempre. */
  var daRivelare = document.querySelectorAll('[data-rivela]');
  function mostra(el) { el.classList.add('visibile'); }
  if (ridotto || !('IntersectionObserver' in window)) {
    daRivelare.forEach(mostra);
  } else {
    var osservatore = new IntersectionObserver(function (elenco) {
      elenco.forEach(function (voce) {
        if (!voce.isIntersecting) return;
        mostra(voce.target);
        osservatore.unobserve(voce.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    daRivelare.forEach(function (el) { osservatore.observe(el); });
  }

  if (puntatoreFine && !ridotto) {
    /* 6. Schede dei progetti che si inclinano seguendo il puntatore */
    document.querySelectorAll('[data-inclina]').forEach(function (scheda) {
      scheda.addEventListener('pointermove', function (e) {
        var r = scheda.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        scheda.style.transform = 'perspective(900px) rotateY(' + (px * 7).toFixed(2) + 'deg) rotateX(' + (-py * 7).toFixed(2) + 'deg) translateY(-4px)';
      });
      scheda.addEventListener('pointerleave', function () { scheda.style.transform = ''; });
    });

    /* 7. Pulsante magnetico: segue leggermente il puntatore */
    document.querySelectorAll('[data-magnetico]').forEach(function (bottone) {
      bottone.addEventListener('pointermove', function (e) {
        var r = bottone.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width / 2) * 0.25;
        var dy = (e.clientY - r.top - r.height / 2) * 0.35;
        bottone.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
      });
      bottone.addEventListener('pointerleave', function () { bottone.style.transform = ''; });
    });
  }
})();
