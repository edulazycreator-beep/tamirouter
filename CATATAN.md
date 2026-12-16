# CATATAN — tamirouter

Landing page SaaS token AI pay-as-you-go (statis). Lima halaman: beranda, paket token, dokumentasi, legal, 404.

## Struktur
- `models.js` — **satu sumber data** model & tarif + `TAMIR_FORM_ENDPOINT`, `TAMIR_EMAIL`. Semua halaman memuat ini lebih dulu dari `script.js`.
- `script.js` — render tabel tarif & dropdown dari `models.js`, angka `[data-model-count]`, kalkulator, formulir, menu mobile, header scroll.
- `style.css` + `style-addon.css` — **setiap halaman wajib memuat keduanya.**
- `paket.html` — halaman paket token (kartu 3 paket, tabel perbandingan fitur, alur isi saldo, metode pembayaran, FAQ paket). Nav "Harga" di semua halaman menunjuk ke sini; `#paket` di beranda tetap ada sebagai ringkasan.
- `docs.html` — dokumentasi API. `legal.html` — S&K + privasi. `404.html` — 404 bermerek.
- `assets/og-src.svg` → `og.png`; `assets/apple-icon-src.svg` → `apple-touch-icon.png`; keduanya dirender workflow `render images`.
- Terbit: https://edulazycreator-beep.github.io/tamirouter/

## Keputusan yang diambil (dan alasannya)
- **Klaim "48 model" diturunkan jadi "N model" dinamis** yang dihitung dari `models.js` (sekarang 8). Angka besar tanpa daftar yang mendukung adalah utang kredibilitas: calon pembeli menghitung sendiri. Kalau daftar model bertambah, angka di hero/paket/judul ikut naik otomatis.
- **Tombol "Masuk" dihapus.** Tidak ada halaman login, jadi tombol itu menjanjikan sesuatu yang tidak ada. Diganti "Status layanan" (header) dan "Daftar" (aksi utama).
- **Section `#tarif` terpisah** dari `#model` (kenapa tamirouter). Dulu nav "Model" menuju section penjelasan, bukan daftar model — label menipu.
- **Status layanan jujur:** angka diberi label "target 99,9% · capaian …", dijelaskan bahwa diperbarui manual, plus baris "Diperbarui: tanggal". Angka uptime tanpa tanggal dan tanpa sumber pemantauan tidak bisa dipertahankan.
- **Formulir tanpa backend** memakai `mailto:` sebagai fallback, dan `fetch` JSON bila `TAMIR_FORM_ENDPOINT` diisi. Jangan pasang form yang pura-pura berhasil: pesan sukses hanya muncul setelah `fetch` benar-benar OK.
- **`color-scheme:light`** mencegah auto-dark Chrome memaksa balik warna yang sudah diukur kontrasnya.

## Pelajaran
- Angka yang sama ditulis di banyak tempat (dulu "48 model" di 4 lokasi, tarif di 3 tempat) adalah bug yang menunggu waktu. Solusi tuntas: satu array data + atribut penanda `data-model-count` / `[data-rate-rows]`, lalu render saat load. Sisa HTML statis hanya untuk keadaan sebelum JS jalan, bukan sumber kebenaran.
- Fallback statis tetap perlu: bila JS gagal, tabel & dropdown masih berisi data yang benar (ditulis manual di HTML), tapi angka model tidak. Terima itu, atau isi juga angka statis — jangan biarkan kosong.
- `scroll-padding-top` mengatasi anchor ketutup header sticky, tapi **tidak** mengatasi `scrollIntoView`/focus yang dipicu skrip → pasang juga `scroll-margin-top` pada `[id]`.
- `.social a{width:36px}` di bawah standar 44px. Menimpanya di `style-addon.css` lebih aman daripada mengedit `style.css` panjang.
- Menambah file CSS baru berarti **setiap** halaman harus menyertakannya; halaman 404 butuh path absolut `/tamirouter/...` karena bisa muncul di kedalaman URL mana pun.
- `og:image` wajib PNG/JPG. `rsvg-convert` (+ `fonts-liberation` untuk font sistem) cukup; workflow `pages` menyusul otomatis setelah commit bot.
- `id` ganda (`section#model` vs `select#model`) → `getElementById` mengembalikan elemen pertama, JS mati diam-diam. Cek daftar id sebelum menaruh JS.
- Literal `\n` di dalam CSS mematikan seluruh rule setelahnya.
- `.nav{margin-left:8px}` dari aturan desktop tetap aktif saat panel jadi `position:fixed` di mobile → reset `margin-left:0` di media query.
- Menu mobile tanpa backdrop/scroll-lock → konten di belakang terlihat & fokus lolos. Solusi: backdrop + `body.menu-open{overflow:hidden}` + focus trap Tab.
- Judul hero `clamp(43px,7.1vw,84px)` terlalu besar untuk 320px → `clamp(27px,11.2vw - 4px,45px)` di `max-width:560px`. Ukur jumlah baris lewat `Range.getClientRects()`, jangan dari screenshot.
- Grid kolom tanpa `minmax(0,1fr)` membuat `pre`/tabel memaksa min-content → scroll ke samping. Tabel lebar dibungkus `.tbl-wrap{overflow-x:auto}`.
- Verifikasi responsif: `documentElement.scrollWidth == clientWidth` **dan** hitung elemen dengan `right > clientWidth` di tiap lebar 280–1440.
- Kontras diukur dari render (Playwright), bukan dari nilai token. `--hair` `#8f978a` (3,0:1 di ground) untuk garis pemisah.
- Font Google di-self-host: 6 woff2 subset latin di `assets/fonts` + `preload` 2 file kritis.
