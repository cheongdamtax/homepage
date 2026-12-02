// 청담 홈페이지 공통: 전체 메뉴, 스크롤 등장 효과, 숫자 올라가기, 첫 화면에서 하단 상담 바 숨김
(function () {
  var b = document.body;
  var btn = document.querySelector('.mbtn');
  if (btn) btn.addEventListener('click', function () { b.classList.toggle('menu-open'); });
  [].forEach.call(document.querySelectorAll('#mnav a'), function (a) { a.addEventListener('click', function () { b.classList.remove('menu-open'); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') b.classList.remove('menu-open'); });
  var hero = document.querySelector('.hero2');
  var onScroll = function () {
    b.classList.toggle('scrolled', window.scrollY > 10);
    if (hero) b.classList.toggle('at-top', window.scrollY < hero.offsetHeight - 200);
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) return;
  var targets = document.querySelectorAll('section:not(.hero2) .wrap > *, .svc, .nmc, .case, .co, .way, .s4, .pc, .post');
  [].forEach.call(targets, function (el) { el.classList.add('rv'); });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  [].forEach.call(targets, function (el) { io.observe(el); });
  [].forEach.call(document.querySelectorAll('[data-count]'), function (el) {
    var end = +el.getAttribute('data-count'), t0 = null;
    var step = function (t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString('ko-KR'); if (p < 1) requestAnimationFrame(step); };
    el.textContent = '0'; setTimeout(function () { requestAnimationFrame(step); }, 300);
  });
})();
