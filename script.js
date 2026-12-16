/* tamirouter — menu mobile, header saat scroll, tabel tarif, kalkulator biaya,
 * dan formulir pendaftaran.
 *
 * Sumber data tunggal: models.js (window.TAMIR_MODELS, TAMIR_FORM_ENDPOINT,
 * TAMIR_EMAIL). File ini tidak menyimpan tarif sendiri.
 */
(function () {
  'use strict';

  var MODELS = window.TAMIR_MODELS || [];
  var FORM_ENDPOINT = window.TAMIR_FORM_ENDPOINT || '';
  var EMAIL = window.TAMIR_EMAIL || 'halo@tamirouter.id';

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

  /* ---------- format angka ---------- */
  function num(n, maxFrac) {
    var frac = typeof maxFrac === 'number' ? maxFrac : 1;
    return n.toLocaleString('id-ID', { maximumFractionDigits: frac });
  }

  function rupiah(n) {
    var bulat = Math.round(n / 100) * 100;
    if (bulat < 1) return 'Rp 0';
    return 'Rp ' + bulat.toLocaleString('id-ID');
  }

  /* ---------- render tabel tarif + dropdown kalkulator ----------
   * Keduanya dibangun dari MODELS supaya tidak mungkin lagi tidak sinkron.
   */
  function renderModel() {
    if (!MODELS.length) return;

    // 1) semua angka "N model" di halaman
    var counters = document.querySelectorAll('[data-model-count]');
    for (var i = 0; i < counters.length; i++) {
      counters[i].textContent = MODELS.length;
    }

    // 2) isi tabel tarif
    var tbody = document.querySelector('[data-rate-rows]');
    if (tbody) {
      var rows = '';
      for (var j = 0; j < MODELS.length; j++) {
        var m = MODELS[j];
        rows += '<tr>' +
          '<th scope="row">' + m.label +
            (m.tag ? '<span class="rt-tag">' + m.tag + '</span>' : '') +
          '</th>' +
          '<td class="rt-vendor">' + m.vendor + '</td>' +
          '<td class="rt-num">Rp ' + num(m.in, 2) + '</td>' +
          '<td class="rt-num is-out">Rp ' + num(m.out, 2) + '</td>' +
          '</tr>';
      }
      tbody.innerHTML = rows;
    }

    // 3) isi dropdown kalkulator
    var sel = document.getElementById('calcModel');
    if (sel) {
      var keep = sel.value;
      var opts = '';
      for (var k = 0; k < MODELS.length; k++) {
        opts += '<option value="' + k + '">' + MODELS[k].label + '</option>';
      }
      sel.innerHTML = opts;
      if (keep && sel.querySelector('option[value="' + keep + '"]')) sel.value = keep;
    }
  }

  renderModel();

  /* ---------- kalkulator biaya ---------- */
  var sel = document.getElementById('calcModel');
  var range = document.getElementById('volume');
  var volLabel = document.getElementById('volLabel');
  var out = document.getElementById('calcTotal');
  var note = document.getElementById('calcNote');

  function ringkas(n) {
    if (n >= 1000000) {
      var jt = n / 1000000;
      return (jt % 1 === 0 ? jt + ' juta' : jt.toFixed(1).replace('.', ',') + ' juta') + ' token';
    }
    if (n >= 1000) return Math.round(n / 1000) + ' ribu token';
    return n + ' token';
  }

  function hitung() {
    if (!sel || !range || !out || !MODELS.length) return;
    var m = MODELS[parseInt(sel.value, 10)] || MODELS[0];
    var vol = parseInt(range.value, 10);
    var total = (vol * 0.7 / 1000) * m.in + (vol * 0.3 / 1000) * m.out;

    if (volLabel) volLabel.textContent = ringkas(vol);
    out.textContent = rupiah(total);

    if (note) {
      if (total <= 25000) {
        note.textContent = 'Masuk paket Coba dulu (saldo Rp 25.000)';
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

  /* ---------- formulir pendaftaran ---------- */
  var form = document.getElementById('daftarForm');
  var msg = document.getElementById('formMsg');

  function setMsg(text, kind) {
    if (!msg) return;
    msg.textContent = text;
    msg.className = 'form-msg show ' + (kind || '');
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nama = (form.elements.nama && form.elements.nama.value || '').trim();
      var email = (form.elements.email && form.elements.email.value || '').trim();
      var paket = (form.elements.paket && form.elements.paket.value || '-').trim();
      var pesan = (form.elements.pesan && form.elements.pesan.value || '').trim();

      if (!nama) { setMsg('Nama belum diisi.', 'err'); form.elements.nama.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setMsg('Alamat email belum benar. Contoh: nama@perusahaan.id', 'err');
        form.elements.email.focus();
        return;
      }

      // mode 1: endpoint formulir diisi -> kirim tanpa buka aplikasi email
      if (FORM_ENDPOINT) {
        setMsg('Mengirim…', '');
        fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ nama: nama, email: email, paket: paket, pesan: pesan })
        }).then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          setMsg('Terima kasih, ' + nama + '. Permintaanmu sudah masuk — kami balas ke ' + email + ' dalam 1 hari kerja.', 'ok');
          form.reset();
        }).catch(function () {
          setMsg('Gagal mengirim otomatis. Kirim lewat email: ' + EMAIL, 'err');
        });
        return;
      }

      // mode 2: belum ada endpoint -> susun email siap kirim
      var subjek = 'Pendaftaran tamirouter — ' + nama;
      var isi = 'Nama: ' + nama + '\n' +
                'Email: ' + email + '\n' +
                'Paket: ' + paket + '\n' +
                (pesan ? '\nCatatan:\n' + pesan + '\n' : '');
      window.location.href = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(subjek) +
        '&body=' + encodeURIComponent(isi);
      setMsg('Aplikasi email dibuka dengan data yang sudah terisi. Tinggal tekan Kirim.', 'ok');
    });
  }
})();
