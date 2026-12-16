# CATATAN — tamirouter

Landing page SaaS token AI pay-as-you-go (statis, 1 halaman).

## Struktur
- `index.html` — seluruh halaman, CSS di `<style>`, token warna/ukuran di `:root` (tema SaaS modern, aksen `#5B5BF7`).
- `script.js` — kalkulator biaya (`#calcModel`, `#volume`) + akordeon FAQ.
- `README.md` — ringkasan proyek.
- Terbit: https://edulazycreator-beep.github.io/tamirouter/

## Cara kerja
- Tanpa build step. Buka `index.html` langsung atau publikasikan via GitHub Pages (branch `main`, folder `/`).
- Harga model ada di satu objek `MODELS` di `script.js` dan di tabel `index.html` — ubah keduanya bersamaan.
- Nomor WhatsApp & email masih placeholder (`wa.me/6281234567890`, `halo@tamirouter.id`): ganti dengan nomor asli.

## Pelajaran
- `id` ganda (`section#model` vs `select#model`) → `getElementById` diam-diam mengembalikan `<section>`, kalkulator & FAQ mati → beri id unik (`#calcModel`) dan cek daftar id sebelum menaruh JS.
- Literal `\n` di dalam CSS mematikan seluruh rule setelahnya (CTA, footer, media query hilang) → tulis newline asli di CSS, jangan escape.
- `git clone`/`curl` ke github.com & raw.githubusercontent sering timeout di runner → unduh file via `cdn.jsdelivr.net/gh/owner/repo@main/...` agar bisa dibuka dan diuji lokal.
- Uji tampilan dengan `runner__browse` ke path lokal (`/work/situs/index.html`) — tidak perlu menunggu Pages selesai build.
- Aksi pengguna di `steps` (select/fill) harus dijalankan ulang tiap pemeriksaan; state tidak terbawa antar panggilan browse.
- `.nav{margin-left:8px}` dari aturan desktop tetap aktif saat panel jadi `position:fixed` di mobile → panel bergeser 8px, celah bergaris di kiri, kanan terpotong → reset `margin-left:0` di dalam media query; diagnosa dengan iframe sempit + `getBoundingClientRect()` untuk mengukur posisi panel, bukan menebak dari screenshot.
- Menu mobile tanpa backdrop/scroll-lock → konten di belakang tetap terlihat & fokus bisa lolos ke luar panel. Solusi: backdrop button + body.menu-open{overflow:hidden} + focus trap Tab di script.js.
- Judul hero `clamp(43px,7.1vw,84px)` terlalu besar untuk 320px → baris terakhir tinggal "AI." → ganti di `@media (max-width:560px)` jadi `clamp(27px,11.2vw - 4px,45px)` (≈11vw, bukan 7vw) supaya selalu 2 baris utuh; ukur jumlah baris lewat `Range.getClientRects()` (hitung `top` unik), jangan dari screenshot.
- Grid kolom tanpa `minmax(0,1fr)` membuat `pre`/tabel memaksa min-content → halaman bisa di-scroll ke samping; bungkus juga `pre`/tabel sebagai wadah scroll sendiri (`overflow-x:auto`).
- Verifikasi responsif wajib ukur `documentElement.scrollWidth == clientWidth` DAN hitung elemen dengan `right > clientWidth` di tiap lebar (280–1440), bukan hanya lihat screenshot.
