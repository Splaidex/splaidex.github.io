(function () {
  var root = document.querySelector('.pj');
  if (!root) return;

  /* code highlighting (Python) */
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  root.querySelectorAll('.pj-code pre').forEach(function (pre) {
    pre.innerHTML = esc(pre.textContent.replace(/\s+$/, '')).split('\n').map(function (line) {
      var i = line.indexOf('#');
      var body = i >= 0 ? line.slice(0, i) : line, cm = i >= 0 ? line.slice(i) : '';
      body = body.replace(/(["'])(.*?)\1/g, '<span class="s">$&</span>')
        .replace(/\b(def|return|for|in|if|else|while|not|break|continue|try|except|import|from|and|or|None|True|False)\b/g, '<span class="k">$1</span>');
      return body + (cm ? '<span class="c">' + cm + '</span>' : '');
    }).join('\n');
  });

  /* lightbox */
  var lb = document.createElement('div');
  lb.className = 'pj-lb';
  lb.innerHTML = '<button class="x" type="button">✕</button><button class="nav prev" type="button">‹</button><img alt=""><button class="nav next" type="button">›</button>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('img'), lbPrev = lb.querySelector('.prev'), lbNext = lb.querySelector('.next');
  var cur = null;
  function openLB(S, j) {
    cur = S; lbImg.src = S.srcs[j]; lb.classList.add('open');
    lbPrev.style.display = lbNext.style.display = S.n > 1 ? '' : 'none';
  }
  function step(d) { cur.go(cur.i + d); lbImg.src = cur.srcs[cur.i]; }
  function closeLB() { lb.classList.remove('open'); }
  lbPrev.onclick = function () { step(-1); };
  lbNext.onclick = function () { step(1); };
  lb.querySelector('.x').onclick = closeLB;
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
  addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* sliders */
  var sliders = [].map.call(root.querySelectorAll('.pj-slider'), function (el) {
    var vp = el.querySelector('.pj-viewport'), track = el.querySelector('.pj-track');
    var slides = [].slice.call(track.children), dots = [].slice.call(el.querySelectorAll('.pj-dots button'));
    var prev = el.querySelector('.prev'), next = el.querySelector('.next'), num = el.querySelector('.pj-n b');
    var S = { i: 0, n: slides.length, moved: 0, timer: null, srcs: slides.map(function (s) { return s.querySelector('img').src; }) };

    function offset(i) {
      var max = track.scrollWidth - vp.clientWidth;
      return Math.min(slides[i].offsetLeft - 10, Math.max(0, max));
    }
    S.go = function (i) {
      S.i = (i + S.n) % S.n;
      track.style.transform = 'translateX(' + (-offset(S.i)) + 'px)';
      slides.forEach(function (s, j) { s.classList.toggle('on', j === S.i); });
      dots.forEach(function (d, j) { d.setAttribute('aria-current', j === S.i); });
      if (num) num.textContent = S.i + 1;
      if (prev) { prev.disabled = S.i === 0; next.disabled = S.i === S.n - 1; }
    };

    if (S.n > 1) {
      prev.onclick = function () { S.go(S.i - 1); };
      next.onclick = function () { S.go(S.i + 1); };
      dots.forEach(function (d, j) { d.onclick = function () { S.go(j); }; });
      el.addEventListener('mouseenter', function () { clearInterval(S.timer); S.timer = setInterval(function () { S.go(S.i + 1); }, 2200); });
      el.addEventListener('mouseleave', function () { clearInterval(S.timer); });
      var x0 = null, base = 0;
      vp.addEventListener('pointerdown', function (e) { x0 = e.clientX; S.moved = 0; base = offset(S.i); track.style.transition = 'none'; clearInterval(S.timer); });
      addEventListener('pointermove', function (e) { if (x0 === null) return; S.moved = e.clientX - x0; track.style.transform = 'translateX(' + (-base + S.moved) + 'px)'; });
      addEventListener('pointerup', function () {
        if (x0 === null) return;
        track.style.transition = '';
        if (Math.abs(S.moved) > 50) S.go(S.i + (S.moved < 0 ? 1 : -1)); else S.go(S.i);
        x0 = null; setTimeout(function () { S.moved = 0; }, 0);
      });
    }
    slides.forEach(function (s, j) {
      s.addEventListener('click', function () {
        if (Math.abs(S.moved) > 5) return;
        if (j !== S.i) S.go(j); else openLB(S, j);
      });
    });
    return S;
  });
  addEventListener('resize', function () { sliders.forEach(function (s) { s.go(s.i); }); });

  /* one-time nudge when a slider scrolls into view */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target; io.unobserve(t);
        t.classList.add('nudge');
        setTimeout(function () { t.classList.remove('nudge'); }, 1500);
      });
    }, { threshold: 0.6 });
    root.querySelectorAll('.pj-slider.multi').forEach(function (s) { io.observe(s); });
  }

  /* filter */
  var flags = [].slice.call(root.querySelectorAll('.pj-flag'));
  flags.forEach(function (b) {
    b.onclick = function () {
      var f = b.dataset.f;
      flags.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      root.querySelectorAll('.pj-item').forEach(function (a) { a.classList.toggle('hidden', !(f === 'all' || a.dataset.cat === f)); });
      sliders.forEach(function (s) { s.go(s.i); });
      var top = root.querySelector('.pj-layout').getBoundingClientRect().top + scrollY - 80;
      if (scrollY > top) scrollTo({ top: top, behavior: 'smooth' });
    };
  });
})();
