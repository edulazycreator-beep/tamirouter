// tamirouter — menu mobile, header saat scroll, accordion satu-satu
(function () {
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  var head = document.querySelector('.site-head');

  function setOpen(open) {
    if (!btn || !nav) return;
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var txt = btn.querySelector('.menu-txt');
    if (txt) txt.textContent = open ? 'Tutup' : 'Menu';
  }

  if (btn && nav) {
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });

    // tutup bila layar melebar
    var mq = window.matchMedia('(min-width: 900px)');
    (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function (e) {
      if (e.matches) setOpen(false);
    });
  }

  // garis bawah header setelah menggulir
  if (head) {
    var onScroll = function () {
      head.classList.toggle('stuck', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})();
