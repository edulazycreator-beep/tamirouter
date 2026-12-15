// tamirouter — menu mobile, header saat scroll, kalkulator biaya
(function () {
  'use strict';

  /* ---------- menu mobile ---------- */
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  var head = document.querySelector('.head');
  var backdrop = document.getElementById('navBackdrop');

  function setOpen(open) {
    if (!btn || !nav) return;
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.body.classList.toggle('menu-open', open);
    if (backdrop) {
      backdrop.classList.toggle('show', open);
      backdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
      backdrop.tabIndex = open ? 0 : -1;
    }
    if (open) {
      var first = nav.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
  }

  if (btn && nav) {
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        setOpen(false);
        btn.focus();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
      // jaga fokus tetap di dalam panel menu saat terbuka
      if (e.key === 'Tab' && btn.getAttribute('aria-expanded') === 'true') {
        var items = nav.querySelectorAll('a, button');
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];
        if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && (document.activeElement === first || document.activeElement === btn)) { e.preventDefault(); last.focus(); }
      }
    });
    var mq = window.matchMedia('(min-width: 901px)');
    var onChange = function (e) { if (e.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------- garis header saat menggulir ---------- */
  if (head) {
    var onScroll = function () {
      head.classList.toggle('stuck', window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- kalkulator biaya ---------- */
  // tarif Rupiah per 1.000 token: [masukan, keluaran]
  var RATES = [
    [2.3, 9.1],     // GPT-4o mini
    [36.5, 146],    // GPT-4o
    [46.9, 234.2],  // Claude Sonnet 4
    [12.5, 62.5],   // Claude Haiku 3.5
    [1.2, 4.6],     // Gemini 2.0 Flash
    [19.5, 78],     // Gemini 2.5 Pro
    [4.2, 8.4],     // DeepSeek V3
    [3.3, 4.4]      // Llama 3.3 70B
  ];

  var sel = document.getElementById('calcModel');
  var range = document.getElementById('volume');
  var volLabel = document.getElementById('volLabel');
  var out = document.getElementById('calcTotal');
  var note = document.getElementById('calcNote');

  function rupiah(n) {
    var bulat = Math.round(n / 100) * 100;
    if (bulat < 1) return 'Rp 0';
    return 'Rp ' + bulat.toLocaleString('id-ID');
  }

  function ringkas(n) {
    if (n >= 1000000) {
      var jt = n / 1000000;
      return (jt % 1 === 0 ? jt + ' juta' : jt.toFixed(1).replace('.', ',') + ' juta') + ' token';
    }
    if (n >= 1000) return Math.round(n / 1000) + ' ribu token';
    return n + ' token';
  }

  function hitung() {
    if (!sel || !range || !out) return;
    var r = RATES[parseInt(sel.value, 10)] || RATES[0];
    var vol = parseInt(range.value, 10);
    var total = (vol * 0.7 / 1000) * r[0] + (vol * 0.3 / 1000) * r[1];

    if (volLabel) volLabel.textContent = ringkas(vol);
    out.textContent = rupiah(total);

    if (note) {
      if (total <= 25000) {
        note.textContent = 'Masuk paket Coba dulu (Rp 25.000)';
      } else if (total <= 105000) {
        note.textContent = 'Masuk paket Produk (saldo Rp 105.000)';
      } else if (total <= 550000) {
        note.textContent = 'Masuk paket Skala (saldo Rp 550.000)';
      } else {
        note.textContent = 'Di atas paket Skala — isi saldo sesuai pemakaian';
      }
    }
  }

  if (sel && range) {
    sel.addEventListener('change', hitung);
    range.addEventListener('input', hitung);
    hitung();
  }
})();
