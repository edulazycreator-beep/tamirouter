// tamirouter — kalkulator simulasi biaya token
(function () {
  var model = document.getElementById('calcModel');
  var volume = document.getElementById('volume');
  var volOut = document.getElementById('volOut');
  var costOut = document.getElementById('costOut');
  var noteOut = document.getElementById('noteOut');
  if (!model || !volume) return;

  function rupiah(n) {
    return 'Rp ' + Math.round(n).toLocaleString('id-ID');
  }

  function hitung() {
    var tarif = model.value.split(',').map(Number);
    var inPer1k = tarif[0];
    var outPer1k = tarif[1];
    var juta = Number(volume.value);
    var totalToken = juta * 1000000;
    // asumsi 70% token masuk, 30% token keluar
    var biaya = (totalToken * 0.7 / 1000) * inPer1k + (totalToken * 0.3 / 1000) * outPer1k;

    volOut.textContent = juta.toLocaleString('id-ID') + ' juta';
    costOut.textContent = rupiah(biaya);

    var paket = biaya <= 25000 ? 'Coba Dulu (Rp 25.000)'
      : biaya <= 105000 ? 'Produk (Rp 100.000, bonus 5%)'
      : biaya <= 550000 ? 'Skala (Rp 500.000, bonus 10%)'
      : 'hubungi kami untuk paket khusus';
    noteOut.textContent = 'Estimasi 70% token masuk + 30% token keluar. Paket yang cocok: ' + paket + '.';
  }

  model.addEventListener('change', hitung);
  volume.addEventListener('input', hitung);
  hitung();

  // FAQ: buka satu, tutup yang lain (opsional, tetap jalan tanpa JS)
  var items = document.querySelectorAll('.faq details');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        items.forEach(function (other) {
          if (other !== d) other.open = false;
        });
      }
    });
  });
})();
