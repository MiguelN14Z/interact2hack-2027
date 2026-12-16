/* Interact2Hack 2027 · Minijuego */
(function () {
  'use strict';

  var lienzo = document.getElementById('juego-lienzo');
  if (!lienzo || !lienzo.getContext) return;
  var ctx = lienzo.getContext('2d');
  var W = lienzo.width, H = lienzo.height;

  var $ = function (id) { return document.getElementById(id); };
  var ui = {
    puntos: $('juego-puntos'), tiempo: $('juego-tiempo'), vidas: $('juego-vidas'), record: $('juego-record'),
    portada: $('juego-portada'), iniciar: $('juego-iniciar'), pausa: $('juego-pausa'), sonido: $('juego-sonido'),
    resultado: $('juego-resultado'), resImg: $('juego-resultado-img'), resTitulo: $('juego-resultado-titulo'),
    final: $('juego-final'), reintentar: $('juego-reintentar'),
  };

  var COLOR = { negro: '#050307', morado: '#A46CFB', profundo: '#5B2BB5', lima: '#5CF000', blanco: '#FFFFFF' };
  var DURACION = 32, VIDAS = 3;
  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Imágenes */
  var cargar = function (src) { var i = new Image(); i.src = src; return i; };
  var img = {
    nooby: cargar('img/juego/nooby-jugador.webp'),
    bug: cargar('img/juego/bug.png'),
  };

  /* Récord */
  var leerRecord = function () { try { return parseInt(localStorage.getItem('i2h-record') || '0', 10) || 0; } catch (e) { return 0; } };
  var guardarRecord = function (n) { try { localStorage.setItem('i2h-record', String(n)); } catch (e) {} };
  var record = leerRecord();
  ui.record.textContent = record;

  /* Sonido 8 bits */
  var conSonido = false, audio = null;
  var pitido = function (frec, dur, tipo) {
    if (!conSonido) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = tipo || 'square';
      o.frequency.value = frec;
      g.gain.setValueAtTime(0.06, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
      o.connect(g); g.connect(audio.destination);
      o.start(); o.stop(audio.currentTime + dur);
    } catch (e) {}
  };
  ui.sonido.addEventListener('click', function () {
    conSonido = !conSonido;
    ui.sonido.setAttribute('aria-pressed', String(conSonido));
    ui.sonido.classList.toggle('!border-lima', conSonido);
    ui.sonido.classList.toggle('!text-lima', conSonido);
    pitido(880, 0.08);
  });

  /* Estrellas */
  var estrellas = [];
  for (var s = 0; s < 70; s++) {
    var capa = s % 3;
    estrellas.push({ x: Math.random() * W, y: Math.random() * H, v: 20 + capa * 35, t: capa === 2 ? 3 : 2,
      c: capa === 0 ? 'rgba(164,108,251,.7)' : (capa === 1 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.9)') });
  }

  /* Estado */
  var estado = 'portada';
  var j, objetos, particulas, ultimo, generar, raf;
  var teclas = { izq: false, der: false }, botonMover = 0, objetivoX = null;

  var reiniciar = function () {
    j = { x: W / 2, y: H - 120, ancho: 80, alto: 82, vel: 0, puntos: 0, vidas: VIDAS, tiempo: DURACION, golpe: 0, sacudida: 0 };
    objetos = []; particulas = []; generar = 0; objetivoX = null;
  };

  var actualizarHud = function () {
    ui.puntos.textContent = j.puntos;
    ui.tiempo.textContent = Math.ceil(j.tiempo);
    ui.vidas.textContent = '♥♥♥'.slice(0, j.vidas) + '♡♡♡'.slice(0, VIDAS - j.vidas);
    var sr = document.getElementById('juego-vidas-sr'); if (sr) sr.textContent = j.vidas;
  };

  /* Objetos que caen */
  var nuevoObjeto = function () {
    var avance = 1 - j.tiempo / DURACION;
    var r = Math.random();
    var tipo = r < 0.3 + avance * 0.15 ? 'bug' : (r < 0.75 ? 'pyc' : 'codigo');
    objetos.push({
      tipo: tipo,
      x: 30 + Math.random() * (W - 60),
      y: -30,
      v: 150 + avance * 170 + Math.random() * 60,
      giro: Math.random() * Math.PI,
      r: tipo === 'codigo' ? 26 : 20,
    });
  };

  var chispas = function (x, y, color, n) {
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 160;
      particulas.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 0.5, c: color });
    }
  };

  var textoFlotante = function (x, y, txt, c) {
    particulas.push({ x: x, y: y, vx: 0, vy: -60, vida: 0.8, txt: txt, c: c });
  };

  /* Bucle */
  var paso = function (t) {
    if (estado !== 'jugando') return;
    var dt = Math.min(0.05, (t - (ultimo || t)) / 1000);
    ultimo = t;

    j.tiempo -= dt;
    if (j.tiempo <= 0) { j.tiempo = 0; terminar(true); return; }

    var dir = (teclas.der ? 1 : 0) - (teclas.izq ? 1 : 0) + botonMover;
    if (objetivoX !== null && dir === 0) {
      j.x += (objetivoX - j.x) * Math.min(1, dt * 12);
    } else {
      j.vel += dir * 2600 * dt;
      j.vel *= Math.pow(0.0015, dt);
      j.x += j.vel * dt;
    }
    j.x = Math.max(j.ancho / 2, Math.min(W - j.ancho / 2, j.x));
    if (j.golpe > 0) j.golpe -= dt;
    if (j.sacudida > 0) j.sacudida -= dt;

    generar -= dt;
    if (generar <= 0) {
      nuevoObjeto();
      generar = 0.62 - (1 - j.tiempo / DURACION) * 0.3;
    }

    for (var i = objetos.length - 1; i >= 0; i--) {
      var o = objetos[i];
      o.y += o.v * dt;
      o.giro += dt * 2;
      var dx = o.x - j.x, dy = o.y - (j.y + 6);
      if (Math.abs(dx) < j.ancho / 2 + o.r * 0.6 && Math.abs(dy) < j.alto / 2 + o.r * 0.6) {
        objetos.splice(i, 1);
        if (o.tipo === 'bug') {
          if (j.golpe <= 0) {
            j.vidas -= 1; j.golpe = 1.1; j.sacudida = 0.3;
            chispas(o.x, o.y, '#FF4A6A', 14); pitido(140, 0.25, 'sawtooth');
            textoFlotante(o.x, o.y, '-1 ♥', '#FF4A6A');
            if (j.vidas <= 0) { actualizarHud(); terminar(false); return; }
          }
        } else {
          var p = o.tipo === 'codigo' ? 25 : 10;
          j.puntos += p;
          chispas(o.x, o.y, COLOR.lima, 10); pitido(o.tipo === 'codigo' ? 1320 : 990, 0.09);
          textoFlotante(o.x, o.y, '+' + p, COLOR.lima);
        }
        continue;
      }
      if (o.y > H + 40) objetos.splice(i, 1);
    }

    for (var k = particulas.length - 1; k >= 0; k--) {
      var q = particulas[k];
      q.x += q.vx * dt; q.y += q.vy * dt; q.vida -= dt;
      if (q.vida <= 0) particulas.splice(k, 1);
    }

    actualizarHud();
    dibujar(dt);
    raf = requestAnimationFrame(paso);
  };

  /* Dibujo */
  var dibujarEstrellas = function (dt) {
    for (var i = 0; i < estrellas.length; i++) {
      var e = estrellas[i];
      e.y += e.v * dt * (reducir ? 0.3 : 1);
      if (e.y > H) { e.y = -4; e.x = Math.random() * W; }
      ctx.fillStyle = e.c;
      ctx.fillRect(Math.round(e.x), Math.round(e.y), e.t, e.t);
    }
  };

  var dibujarObjeto = function (o) {
    ctx.save();
    ctx.translate(o.x, o.y);
    if (o.tipo === 'bug') {
      ctx.imageSmoothingEnabled = false;
      var b = img.bug;
      if (b.complete && b.naturalWidth) ctx.drawImage(b, -b.naturalWidth * 1.5, -b.naturalHeight * 1.5, b.naturalWidth * 3, b.naturalHeight * 3);
      else { ctx.fillStyle = '#FF4A6A'; ctx.fillRect(-16, -14, 32, 28); }
    } else {
      ctx.rotate(Math.sin(o.giro) * 0.25);
      ctx.font = '900 ' + (o.tipo === 'codigo' ? 34 : 44) + 'px "Big Shoulders Display", Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = COLOR.lima;
      ctx.shadowBlur = 14;
      ctx.fillStyle = COLOR.lima;
      ctx.fillText(o.tipo === 'codigo' ? '</>' : ';', 0, 0);
    }
    ctx.restore();
  };

  var dibujarNooby = function () {
    var sprite = img.nooby;
    var parpadea = j.golpe > 0 && Math.floor(j.golpe * 10) % 2 === 0;
    if (parpadea) return;
    var flot = reducir ? 0 : Math.sin(performance.now() / 300) * 4;
    var sx = j.sacudida > 0 ? (Math.random() - 0.5) * 8 : 0;
    if (sprite.complete && sprite.naturalWidth) {
      var alto = j.alto + 14, ancho = alto * sprite.naturalWidth / sprite.naturalHeight;
      ctx.drawImage(sprite, j.x - ancho / 2 + sx, j.y - alto / 2 + flot, ancho, alto);
    } else {
      ctx.fillStyle = COLOR.morado;
      ctx.fillRect(j.x - 30, j.y - 30, 60, 60);
    }
  };

  var dibujar = function (dt) {
    ctx.fillStyle = COLOR.negro;
    ctx.fillRect(0, 0, W, H);
    var g = ctx.createRadialGradient(W / 2, H * 0.3, 10, W / 2, H * 0.3, W * 0.9);
    g.addColorStop(0, 'rgba(91,43,181,.35)');
    g.addColorStop(1, 'rgba(5,3,7,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    dibujarEstrellas(dt || 0);
    ctx.strokeStyle = 'rgba(164,108,251,.18)';
    ctx.lineWidth = 1;
    for (var y = H - 60; y < H; y += 12) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke(); }
    if (objetos) objetos.forEach(dibujarObjeto);
    if (j && estado !== 'portada') dibujarNooby();
    if (particulas) {
      particulas.forEach(function (q) {
        ctx.globalAlpha = Math.max(0, q.vida * 1.6);
        ctx.fillStyle = q.c;
        if (q.txt) {
          ctx.font = '900 26px "Big Shoulders Display", Impact, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(q.txt, q.x, q.y);
        } else {
          ctx.fillRect(Math.round(q.x), Math.round(q.y), 4, 4);
        }
        ctx.globalAlpha = 1;
      });
    }
  };

  /* Estados */
  var iniciar = function () {
    reiniciar();
    actualizarHud();
    ui.portada.hidden = true;
    ui.resultado.hidden = true;
    ui.pausa.disabled = false;
    ui.pausa.textContent = 'Pausa';
    estado = 'jugando';
    document.body.classList.add('jugando');
    ultimo = null;
    pitido(660, 0.08); setTimeout(function () { pitido(990, 0.12); }, 90);
    raf = requestAnimationFrame(paso);
    lienzo.scrollIntoView({ block: 'nearest', behavior: reducir ? 'auto' : 'smooth' });
  };

  var pausar = function () {
    if (estado === 'jugando') {
      estado = 'pausa';
      cancelAnimationFrame(raf);
      ui.pausa.textContent = 'Seguir';
      ctx.fillStyle = 'rgba(5,3,7,.6)';
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = COLOR.lima;
      ctx.font = '900 44px "Big Shoulders Display", Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PAUSA', W / 2, H / 2);
    } else if (estado === 'pausa') {
      estado = 'jugando';
      ui.pausa.textContent = 'Pausa';
      ultimo = null;
      raf = requestAnimationFrame(paso);
    }
  };

  var terminar = function (gano) {
    estado = 'fin';
    document.body.classList.remove('jugando');
    cancelAnimationFrame(raf);
    ui.pausa.disabled = true;
    dibujar(0);
    var nuevoRecord = j.puntos > record;
    if (nuevoRecord) { record = j.puntos; guardarRecord(record); ui.record.textContent = record; }
    ui.final.textContent = j.puntos;
    ui.resTitulo.textContent = nuevoRecord && j.puntos > 0 ? '¡Nuevo récord!' : (gano ? '¡Misión cumplida!' : '¡Los bugs ganaron esta vez!');
    ui.resultado.hidden = false;
    pitido(gano ? 784 : 220, 0.2); setTimeout(function () { pitido(gano ? 1046 : 165, 0.3); }, 160);
    ui.reintentar.focus();
  };

  /* Controles */
  ui.iniciar.addEventListener('click', iniciar);
  ui.reintentar.addEventListener('click', iniciar);
  ui.pausa.addEventListener('click', pausar);

  document.addEventListener('keydown', function (e) {
    if (estado !== 'jugando' && estado !== 'pausa') return;
    var k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') { teclas.izq = true; objetivoX = null; e.preventDefault(); }
    else if (k === 'ArrowRight' || k === 'd' || k === 'D') { teclas.der = true; objetivoX = null; e.preventDefault(); }
    else if (k === 'p' || k === 'P' || k === 'Escape') { pausar(); e.preventDefault(); }
  });
  document.addEventListener('keyup', function (e) {
    var k = e.key;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') teclas.izq = false;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') teclas.der = false;
  });

  var aX = function (e) { var r = lienzo.getBoundingClientRect(); return (e.clientX - r.left) * W / r.width; };
  lienzo.addEventListener('pointerdown', function (e) { if (estado === 'jugando') { objetivoX = aX(e); lienzo.setPointerCapture(e.pointerId); } });
  lienzo.addEventListener('pointermove', function (e) { if (estado === 'jugando' && (e.buttons || e.pointerType === 'touch')) objetivoX = aX(e); });

  document.querySelectorAll('[data-juego-mover]').forEach(function (b) {
    var d = parseInt(b.getAttribute('data-juego-mover'), 10);
    var on = function (e) { e.preventDefault(); botonMover = d; objetivoX = null; };
    var off = function () { botonMover = 0; };
    b.addEventListener('pointerdown', on);
    b.addEventListener('pointerup', off);
    b.addEventListener('pointerleave', off);
    b.addEventListener('pointercancel', off);
  });

  document.addEventListener('visibilitychange', function () { if (document.hidden && estado === 'jugando') pausar(); });

  /* Pantalla inicial */
  reiniciar();
  var portada = function () { dibujar(0.016); if (estado === 'portada') requestAnimationFrame(portada); };
  if (reducir) dibujar(0); else requestAnimationFrame(portada);
})();
