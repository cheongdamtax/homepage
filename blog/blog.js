// 청담 블로그: 새 글 목록(blog/posts.json)을 보여 줍니다.
(function () {
  var esc = function (s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var fmt = function (iso) { var d = new Date(new Date(iso).getTime() + 9 * 3600e3); return d.getUTCFullYear() + '. ' + String(d.getUTCMonth() + 1).padStart(2, '0') + '. ' + String(d.getUTCDate()).padStart(2, '0'); };
  var card = function (it, external) {
    return '<a class="post bp" href="' + esc(it.link) + '"' + (external ? ' target="_blank" rel="noopener"' : '') + '>' +
      (it.image ? '<div class="thumb"><img src="' + esc(it.image) + '" alt="" loading="lazy"></div>' : '') +
      '<div class="pb"><p class="dt">' + (it.cat ? '<span class="cat-in">' + esc(it.cat) + '</span>' : '') + fmt(it.date) + '</p><h3>' + esc(it.title) + '</h3><p class="ds">' + esc(it.desc) + '</p></div></a>';
  };
  var getNew = fetch('posts.json?t=' + Date.now()).then(function (r) { return r.json(); }).then(function (j) {
    return (j.posts || []).map(function (p) { return { title: p.title, desc: p.desc, date: p.date, cat: p.cat, image: p.image, link: p.slug + '.html' }; });
  }).catch(function () { return []; });

  getNew.then(function (res0) {
    var news = res0.sort(function (a, b) { return b.date.localeCompare(a.date); });
    var list = document.getElementById('blogList');
    if (list) {
      var cats = [];
      news.forEach(function (p) { if (p.cat && cats.indexOf(p.cat) < 0) cats.push(p.cat); });
      var chips = document.getElementById('catChips');
      if (chips) {
        chips.innerHTML += cats.map(function (c) { return '<button data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
        chips.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          [].forEach.call(chips.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
          draw(b.getAttribute('data-cat'));
        });
      }
      var draw = function (cat) {
        var arr = news.filter(function (p) { return !cat || p.cat === cat; });
        list.innerHTML = arr.length ? arr.map(function (p) { return card(p, false); }).join('') : '<p class="empty">아직 글이 없어요.</p>';
      };
      draw('');
    }
    var more = document.getElementById('morePosts');
    if (more) {
      var here = location.pathname.split('/').pop();
      var pool = news.filter(function (p) { return p.link !== here; }).map(function (p) { return [p, false]; }).slice(0, 3);
      more.innerHTML = pool.map(function (x) { return card(x[0], x[1]); }).join('');
      var sec = more.closest('section'); if (sec) sec.style.display = pool.length ? '' : 'none';
    }
  });
})();
