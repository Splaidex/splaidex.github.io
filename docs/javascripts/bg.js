/* Background particles: slow red dots, nearby ones joined by lines */
(function () {
  if (document.getElementById('bg-particles')) return;
  var c = document.createElement('canvas');
  c.id = 'bg-particles';
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;';
  document.body.insertBefore(c, document.body.firstChild);
  var x = c.getContext('2d');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W, H, P = [], LINK = 120;

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    c.style.width = W + 'px'; c.style.height = H + 'px';
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.min(90, Math.round(W * H / 22000));
    P = [];
    for (var i = 0; i < n; i++) {
      P.push({ x: Math.random() * W, y: Math.random() * H,
               vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
               r: Math.random() * 1.4 + 0.4 });
    }
  }

  function draw() {
    x.clearRect(0, 0, W, H);
    var i, j, a, b, d;
    for (i = 0; i < P.length; i++) {
      a = P[i];
      if (!still) { a.x = (a.x + a.vx + W) % W; a.y = (a.y + a.vy + H) % H; }
      x.fillStyle = 'rgba(255,48,48,0.8)';
      x.beginPath(); x.arc(a.x, a.y, a.r, 0, 7); x.fill();
    }
    x.lineWidth = 1;
    for (i = 0; i < P.length; i++) {
      for (j = i + 1; j < P.length; j++) {
        a = P[i]; b = P[j];
        d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < LINK) {
          x.strokeStyle = 'rgba(204,0,0,' + ((1 - d / LINK) * 0.45) + ')';
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
        }
      }
    }
  }

  function loop() { draw(); requestAnimationFrame(loop); }

  size();
  addEventListener('resize', function () { size(); if (still) draw(); });
  if (still) draw(); else requestAnimationFrame(loop);
})();
