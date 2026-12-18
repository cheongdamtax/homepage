// 방문 통계(구글 애널리틱스 GA4, 2026-12-18 설치, 측정 ID G-0H88T8MHHJ): 모든 페이지(블로그 포함)가 이 파일을 불러오므로 여기 한 곳에서 넣는다.
// 상담 신청서 제출(generate_lead), 전화(phone_click), 카카오톡(kakao_click), 네이버 톡톡(talktalk_click), 메일(email_click), 상담 버튼(consult_cta_click)을 이벤트로 남긴다. 이름·연락처 등 입력값은 보내지 않는다.
(function () {
  if (window.__cdGA) return; window.__cdGA = 1;
  var ID = 'G-0H88T8MHHJ';
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  (document.head || document.documentElement).appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date()); window.gtag('config', ID);
  function ev(name, p) { try { window.gtag('event', name, p || {}); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
    var h = a.getAttribute('href') || '';
    var p = { link_url: h, link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40), page_path: location.pathname };
    if (/^tel:/i.test(h)) ev('phone_click', p);
    else if (/pf\.kakao\.com/i.test(h)) ev('kakao_click', p);
    else if (/talk\.naver\.com/i.test(h)) ev('talktalk_click', p);
    else if (/^mailto:/i.test(h)) ev('email_click', p);
    else if (/#consult/.test(h)) ev('consult_cta_click', p);
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.classList && f.classList.contains('cf')) { var t = document.getElementById('tp'); ev('generate_lead', { method: 'consult_form', page_path: location.pathname, form_topic: t ? t.value : '' }); }
  }, true);
})();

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

// 구성원 이름을 누르면 내선번호 창 (2026-12-04)
(function () {
  var DIR = {"신세미":{"ext":"9607","tel":"02-2135-9607"},"황다빈":{"ext":"","tel":""},"이지용":{"ext":"3149","tel":"02-2135-3149"},"곽지안":{"ext":"3150","tel":"02-2135-3150"},"이지해":{"ext":"0956","tel":"070-7599-0956"},"김서윤":{"ext":"9609","tel":"02-2135-9609"},"이명현":{"ext":"3145","tel":"02-2135-3145"},"황지민":{"ext":"0958","tel":"070-7599-0958"},"이진원":{"ext":"3526","tel":"02-2138-3526"},"오수미":{"ext":"3527","tel":"02-2138-3527"},"유창한":{"ext":"9608","tel":"02-2135-9608"},"김재헌":{"ext":"3146","tel":"02-2135-3146"},"이애경":{"ext":"7923","tel":"02-2138-7923"},"이지나":{"ext":"3520","tel":"02-2138-3520"},"김윤지":{"ext":"4135","tel":"070-7599-4135"},"한정희":{"ext":"9602","tel":"02-2135-9602"},"김영재":{"ext":"3147","tel":"02-2135-3147"},"황윤찬":{"ext":"3148","tel":"02-2135-3148"},"이지예":{"ext":"3524","tel":"02-2138-3524"},"황상욱":{"ext":"0955","tel":"070-7599-0955"},"이가빈":{"ext":"3523","tel":"02-2138-3523"},"최희유":{"ext":"","tel":""},"김영국":{"ext":"0975","tel":"070-8664-0975"},"조지훈":{"ext":"","tel":""},"이영채":{"ext":"","tel":""},"조성권":{"ext":"","tel":""},"임재한":{"ext":"","tel":""},"황정길":{"ext":"3528","tel":"02-2138-3528"},"윤영섭":{"ext":"9610","tel":"02-2135-9610"},"유정연":{"ext":"","tel":""}};
  var MAIN = '02-2138-7921';
  var cards = document.querySelectorAll('#people .nmc, #people .pc');
  if (!cards.length) return;
  var box = document.createElement('div');
  box.className = 'ext-pop'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<div class="ext-card"><button class="ext-x" aria-label="닫기">&times;</button><p class="ext-r"></p><p class="ext-n"></p><div class="ext-body"></div></div>';
  document.body.appendChild(box);
  var close = function () { box.classList.remove('on'); };
  box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.ext-x')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  [].forEach.call(cards, function (c) {
    var nEl = c.querySelector('.n, .nm'); if (!nEl) return;
    var name = (nEl.childNodes[0] && nEl.childNodes[0].textContent || nEl.textContent).trim();
    var rEl = c.querySelector('.r, .nm span'); var role = rEl ? rEl.textContent.trim() : '';
    if (!name || name.indexOf('임직원') === 0) return;
    c.classList.add('has-ext'); c.setAttribute('tabindex', '0'); c.setAttribute('role', 'button'); c.setAttribute('aria-label', name + ' 연락처 보기');
    var open = function () {
      var d = DIR[name] || {};
      box.querySelector('.ext-n').textContent = name;
      box.querySelector('.ext-r').textContent = role;
      var html = '';
      if (d.ext) {
        html += '<div class="ext-row"><span>내선번호</span><b>' + d.ext + '</b></div>';
        if (d.tel) html += '<a class="ext-row ext-tel" href="tel:' + d.tel.replace(/-/g, '') + '"><span>직통 전화</span><b>' + d.tel + '</b></a>';
        html += '<p class="ext-tip">휴대폰에서는 직통 전화를 누르면 바로 연결돼요.</p>';
      } else {
        html += '<a class="ext-row ext-tel" href="tel:' + MAIN.replace(/-/g, '') + '"><span>대표번호</span><b>' + MAIN + '</b></a><p class="ext-tip">대표번호로 연락 주시면 연결해 드려요.</p>';
      }
      box.querySelector('.ext-body').innerHTML = html;
      box.classList.add('on');
    };
    c.addEventListener('click', open);
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
})();
