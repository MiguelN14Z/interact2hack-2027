/* Interact2Hack 2027 · JavaScript */
(function () {
  'use strict';

  var reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Menú móvil */
  var botonAbrir = document.querySelector('[data-menu-abrir]');
  var menu = document.getElementById('menu-movil');

  if (botonAbrir && menu) {
    var botonCerrar = menu.querySelector('[data-menu-cerrar]');

    var enfocables = function () {
      return Array.prototype.slice.call(menu.querySelectorAll('a[href], button:not([disabled])'));
    };

    var abrirMenu = function () {
      menu.hidden = false;
      document.body.classList.add('menu-abierto');
      botonAbrir.setAttribute('aria-expanded', 'true');
      var primerEnlace = menu.querySelector('.menu-enlace');
      if (primerEnlace) primerEnlace.focus();
    };

    var cerrarMenu = function (devolverFoco) {
      if (menu.hidden) return;
      menu.hidden = true;
      document.body.classList.remove('menu-abierto');
      botonAbrir.setAttribute('aria-expanded', 'false');
      if (devolverFoco) botonAbrir.focus();
    };

    botonAbrir.addEventListener('click', abrirMenu);
    if (botonCerrar) botonCerrar.addEventListener('click', function () { cerrarMenu(true); });

    menu.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        cerrarMenu(true);
        return;
      }
      if (e.key !== 'Tab') return;
      var lista = enfocables();
      var primero = lista[0];
      var ultimo = lista[lista.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    });

    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) {
      if (e.matches) cerrarMenu(false);
    });
  }

  /* Cuenta regresiva por fases */
  var FECHAS = {
    inicioEarly: new Date('2027-01-05T00:00:00-05:00'),
    finEarly: new Date('2027-01-21T00:00:00-05:00'),
    inicioHackathon: new Date('2027-02-19T00:00:00-05:00'),
    finHackathon: new Date('2027-02-22T00:00:00-05:00'),
  };

  var TEXTOS = {
    antes: 'El early bird abre en',
    early: 'Early bird cierra en',
    hackathon: 'El hackathon empieza en',
    enCurso: 'El hackathon está en marcha · 19–21 feb',
    gracias: 'Gracias por participar en Interact2Hack 2027',
  };

  var TEXTOS_CTA = {
    antes: 'Inscríbete en el early bird, del 5 al 20 de enero.',
    early: 'El early bird cierra el 20 de enero.',
    hackathon: 'Inscripciones generales abiertas desde el 21 de enero.',
    enCurso: 'El hackathon está en marcha. Síguelo en Instagram @usfqinteractivos.',
    gracias: 'Gracias por participar en Interact2Hack 2027.',
  };

  var contadores = document.querySelectorAll('[data-contador]');
  var textosCta = document.querySelectorAll('[data-cta-texto]');
  var textosCortos = document.querySelectorAll('[data-contador-texto]');

  var dosDigitos = function (n) { return n < 10 ? '0' + n : String(n); };

  var calcularFase = function (ahora) {
    if (ahora < FECHAS.inicioEarly) return { fase: 'antes', meta: FECHAS.inicioEarly };
    if (ahora < FECHAS.finEarly) return { fase: 'early', meta: FECHAS.finEarly };
    if (ahora < FECHAS.inicioHackathon) return { fase: 'hackathon', meta: FECHAS.inicioHackathon };
    if (ahora < FECHAS.finHackathon) return { fase: 'enCurso', meta: null };
    return { fase: 'gracias', meta: null };
  };

  var actualizarContadores = function () {
    var ahora = new Date();
    var estado = calcularFase(ahora);
    var dias = 0, horas = 0, minutos = 0;

    if (estado.meta) {
      var restante = Math.max(0, estado.meta - ahora);
      var totalMin = Math.floor(restante / 60000);
      dias = Math.floor(totalMin / 1440);
      horas = Math.floor((totalMin % 1440) / 60);
      minutos = totalMin % 60;
    }

    contadores.forEach(function (el) {
      var etiqueta = el.querySelector('[data-contador-etiqueta]');
      var unidades = el.querySelector('[data-contador-unidades]');
      if (etiqueta) etiqueta.textContent = TEXTOS[estado.fase];
      if (unidades) {
        unidades.hidden = !estado.meta;
        var d = unidades.querySelector('[data-dias]');
        var h = unidades.querySelector('[data-horas]');
        var m = unidades.querySelector('[data-min]');
        if (d) d.textContent = dosDigitos(dias);
        if (h) h.textContent = dosDigitos(horas);
        if (m) m.textContent = dosDigitos(minutos);
      }
      el.setAttribute('data-fase', estado.fase);
    });

    textosCortos.forEach(function (el) {
      el.textContent = estado.meta
        ? TEXTOS[estado.fase] + ' ' + dias + 'd ' + dosDigitos(horas) + 'h ' + dosDigitos(minutos) + 'm'
        : TEXTOS[estado.fase];
    });

    textosCta.forEach(function (el) {
      el.textContent = TEXTOS_CTA[estado.fase];
    });
  };

  if (contadores.length || textosCortos.length || textosCta.length) {
    actualizarContadores();
    setInterval(actualizarContadores, 15000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) actualizarContadores(); });
  }

  /* Pestañas del Cronograma */
  document.querySelectorAll('[data-pestanas]').forEach(function (grupo) {
    var lista = grupo.querySelector('[role="tablist"]');
    var pestanas = Array.prototype.slice.call(grupo.querySelectorAll('[role="tab"]'));
    var paneles = pestanas.map(function (p) { return document.getElementById(p.getAttribute('aria-controls')); });
    if (!lista || !pestanas.length) return;

    var activar = function (indice, enfocar) {
      pestanas.forEach(function (p, i) {
        var activa = i === indice;
        p.setAttribute('aria-selected', activa ? 'true' : 'false');
        p.tabIndex = activa ? 0 : -1;
        if (paneles[i]) paneles[i].hidden = !activa;
      });
      if (enfocar) pestanas[indice].focus();
    };

    lista.hidden = false;
    grupo.classList.add('con-js');
    var inicial = 0;
    var fechasDias = (grupo.getAttribute('data-pestanas-fechas') || '').split(',');
    var hoy = new Date(Date.now() - 5 * 3600 * 1000).toISOString().slice(0, 10);
    fechasDias.forEach(function (f, i) { if (f.trim() === hoy && i < pestanas.length) inicial = i; });
    activar(inicial, false);

    pestanas.forEach(function (p, i) {
      p.addEventListener('click', function () { activar(i, false); });
      p.addEventListener('keydown', function (e) {
        var nuevo = null;
        if (e.key === 'ArrowRight') nuevo = (i + 1) % pestanas.length;
        else if (e.key === 'ArrowLeft') nuevo = (i - 1 + pestanas.length) % pestanas.length;
        else if (e.key === 'Home') nuevo = 0;
        else if (e.key === 'End') nuevo = pestanas.length - 1;
        if (nuevo !== null) {
          e.preventDefault();
          activar(nuevo, true);
        }
      });
    });
  });

  /* Video recap */
  document.querySelectorAll('[data-video]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      var diapositiva = boton.closest('[data-video-contenedor]');
      var nuevo = document.createElement('iframe');
      nuevo.src = boton.getAttribute('data-video-src');
      nuevo.title = boton.getAttribute('data-video-titulo') || 'Video';
      nuevo.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
      nuevo.allowFullscreen = true;
      nuevo.className = 'absolute inset-0 w-full h-full border-0';
      nuevo.tabIndex = -1;
      diapositiva.innerHTML = '';
      diapositiva.classList.remove('foto');
      diapositiva.classList.add('relative', 'overflow-hidden', 'border', 'border-linea', 'bg-tinta');
      diapositiva.appendChild(nuevo);
      nuevo.focus();
    });
  });

  /* Animaciones de entrada */
  var raiz = document.documentElement;
  if (raiz.classList.contains('js-anim') && 'IntersectionObserver' in window) {
    window.i2hAnim = true;

    var ESCALON = 110, BASE = 120, MAX_ESCALONES = 6;

    var contarCifra = function (el, espera) {
      var final = el.textContent.trim();
      var n = parseInt(final, 10);
      var visible = document.createElement('span');
      var lector = document.createElement('span');
      visible.setAttribute('aria-hidden', 'true');
      visible.textContent = '0';
      lector.className = 'sr-only';
      lector.textContent = final;
      el.textContent = '';
      el.appendChild(visible);
      el.appendChild(lector);
      var duracion = 1100, inicio = null;
      setTimeout(function () {
        window.requestAnimationFrame(function paso(t) {
          if (inicio === null) inicio = t;
          var avance = Math.min(1, (t - inicio) / duracion);
          visible.textContent = String(Math.round(n * avance));
          if (avance < 1) window.requestAnimationFrame(paso);
          else el.textContent = final;
        });
      }, espera);
    };

    var mostrar = function (el, indice) {
      var retraso = Math.min(indice, MAX_ESCALONES) * ESCALON + BASE;
      el.style.setProperty('--retraso', retraso + 'ms');
      el.classList.add('visible');
      if (el.hasAttribute('data-anim')) {
        el.querySelectorAll('.cifra').forEach(function (c) {
          if (/^\d+$/.test(c.textContent.trim()) && !c.hasAttribute('data-contada')) {
            c.setAttribute('data-contada', '');
            contarCifra(c, retraso + 200);
          }
        });
      }
    };

    var observador = new IntersectionObserver(function (entradas) {
      var nuevas = entradas
        .filter(function (e) { return e.isIntersecting; })
        .map(function (e) { return e.target; })
        .sort(function (a, b) {
          return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
        });
      var i = 0;
      nuevas.forEach(function (el) {
        observador.unobserve(el);
        (vigias.get(el) || [el]).forEach(function (objetivo) {
          mostrar(objetivo, i);
          i += 1;
        });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    var vigias = new Map();
    document.querySelectorAll('[data-anim="barrido"] [data-anim], details [data-anim]').forEach(function (el) {
      el.removeAttribute('data-anim');
    });
    document.querySelectorAll('[data-anim], [data-deriva]').forEach(function (el) {
      if (el.getAttribute('data-anim') === 'barrido' && el.parentElement) {
        var vigia = el.parentElement;
        if (!vigias.has(vigia)) {
          vigias.set(vigia, vigia.hasAttribute('data-anim') || vigia.hasAttribute('data-deriva') ? [vigia] : []);
          observador.observe(vigia);
        }
        vigias.get(vigia).push(el);
      } else if (!vigias.has(el)) {
        observador.observe(el);
      }
    });

    var j = 0;
    vigias.forEach(function (objetivos, vigia) {
      if (vigia.getBoundingClientRect().top < window.innerHeight) {
        observador.unobserve(vigia);
        objetivos.forEach(function (o) { mostrar(o, j); j += 1; });
      }
    });
    document.querySelectorAll('[data-anim], [data-deriva]').forEach(function (el) {
      if (vigias.has(el) || el.classList.contains('visible') || el.getAttribute('data-anim') === 'barrido') return;
      var caja = el.getBoundingClientRect();
      if (caja.top < window.innerHeight && caja.bottom > 0 && el.offsetParent !== null) {
        observador.unobserve(el);
        mostrar(el, j);
        j += 1;
      }
    });
  }

  /* Nooby guía */
  var guia = document.querySelector('[data-nooby]');
  if (guia) {
    var nBoton = guia.querySelector('[data-nooby-boton]');
    var nBurbuja = document.getElementById('nooby-burbuja');
    var nTexto = guia.querySelector('[data-nooby-texto]');
    var nImg = guia.querySelector('[data-nooby-img]');
    var nConsejos = Array.prototype.slice.call(guia.querySelectorAll('[data-nooby-consejos] li')).filter(function (li) {
      var hasta = li.getAttribute('data-hasta');
      return !hasta || Date.now() <= Date.parse(hasta);
    });
    var nIndice = 0;

    var mostrarConsejo = function (i) {
      var li = nConsejos[i];
      if (!li) return;
      nTexto.innerHTML = li.innerHTML;
      var pose = li.getAttribute('data-pose');
      if (pose) nImg.src = 'img/mascota/' + pose + '.webp';
      if (!reducirMovimiento.matches) {
        nImg.classList.remove('nooby-saluda');
        void nImg.offsetWidth;
        nImg.classList.add('nooby-saluda');
      }
    };
    var abrirGuia = function () {
      nBurbuja.hidden = false;
      nBoton.setAttribute('aria-expanded', 'true');
      mostrarConsejo(nIndice);
    };
    var cerrarGuia = function (devolverFoco) {
      nBurbuja.hidden = true;
      nBoton.setAttribute('aria-expanded', 'false');
      nImg.src = 'img/mascota/nooby-saludo.webp';
      if (devolverFoco) nBoton.focus();
    };

    guia.hidden = false;
    nBoton.addEventListener('click', function () {
      if (nBurbuja.hidden) abrirGuia();
      else { nIndice = (nIndice + 1) % nConsejos.length; mostrarConsejo(nIndice); }
    });
    guia.querySelector('[data-nooby-siguiente]').addEventListener('click', function () {
      nIndice = (nIndice + 1) % nConsejos.length;
      mostrarConsejo(nIndice);
    });
    guia.querySelector('[data-nooby-cerrar]').addEventListener('click', function () { cerrarGuia(true); });
    guia.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nBurbuja.hidden) cerrarGuia(true); });

    var yaSaludo = false;
    try { yaSaludo = sessionStorage.getItem('i2h-nooby') === '1'; } catch (e) {}
    if (!yaSaludo) {
      setTimeout(function () {
        nImg.classList.remove('nooby-saluda');
        void nImg.offsetWidth;
        nImg.classList.add('nooby-saluda');
        try { sessionStorage.setItem('i2h-nooby', '1'); } catch (e) {}
      }, 2500);
    }
  }

  /* Fechas clave */
  var hitos = Array.prototype.slice.call(document.querySelectorAll('.hito[data-desde]'));
  if (hitos.length) {
    var ahora = Date.now();
    var activo = -1, enCurso = false;
    hitos.forEach(function (h, i) {
      var desde = Date.parse(h.getAttribute('data-desde'));
      var hasta = Date.parse(h.getAttribute('data-hasta'));
      if (activo === -1 && ahora <= hasta) { activo = i; enCurso = ahora >= desde; }
    });
    hitos.forEach(function (h, i) {
      if (i === activo) {
        h.setAttribute('data-activo', '');
        var chip = h.querySelector('[data-hito-chip]');
        if (chip) chip.textContent = enCurso ? 'Ahora' : 'Lo que viene';
      } else {
        h.removeAttribute('data-activo');
      }
    });
  }
})();
