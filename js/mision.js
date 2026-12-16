/* Interact2Hack 2027 · Fondo de estrellas */
(function () {
  'use strict';

  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lienzo = document.getElementById('cosmos');
  if (!lienzo || !lienzo.getContext) return;

  var ctx = lienzo.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W = 0, H = 0, estrellas = [];
  var COLORES = ['255,255,255', '255,255,255', '255,255,255', '164,108,251', '92,240,0'];
  var activo = true;

  var crear = function () {
    W = window.innerWidth; H = window.innerHeight;
    lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.round(Math.min(160, (W * H) / 9000));
    estrellas = [];
    for (var i = 0; i < n; i++) {
      estrellas.push({
        x: Math.random() * W,
        y: Math.random() * H,
        z: Math.random() * 0.9 + 0.1,
        c: COLORES[(Math.random() * COLORES.length) | 0],
        f: Math.random() * Math.PI * 2
      });
    }
  };

  var dibujar = function (t) {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < estrellas.length; i++) {
      var s = estrellas[i];
      var brillo = 0.2 + 0.45 * s.z * (0.7 + 0.3 * Math.sin(t / 1400 + s.f));
      var tam = s.z * 1.6 + 0.4;
      ctx.fillStyle = 'rgba(' + s.c + ',' + brillo + ')';
      ctx.fillRect(s.x, s.y, tam, tam);
    }
  };

  var ultimo = 0;
  var bucle = function (t) {
    if (!activo) return;
    if (t - ultimo > 66) { ultimo = t; dibujar(t); }
    requestAnimationFrame(bucle);
  };

  crear();
  if (reducir) {
    dibujar(0);
  } else {
    requestAnimationFrame(bucle);
    document.addEventListener('visibilitychange', function () {
      activo = !document.hidden;
      if (activo) requestAnimationFrame(bucle);
    });
  }

  var tRes;
  window.addEventListener('resize', function () {
    clearTimeout(tRes);
    tRes = setTimeout(function () { crear(); dibujar(performance.now()); }, 150);
  });
})();
