# CATATAN — tamirouter

Landing page SaaS token AI pay-as-you-go (statis, 1 halaman + halaman legal + 404).

## Struktur
- `index.html` — halaman utama, CSS di `style.css`, token warna/ukuran di `:root` (aksen `#0e7a5f`).
- `style-addon.css` — muatan tambahan: `scroll-padding-top` anchor + gaya `.nf` untuk 404.
- `legal.html` — S&K, refund, privasi.
- `404.html` — halaman 404 bermerek; GitHub Pages memakainya otomatis.
- `robots.txt`, `sitemap.xml`, `.nojekyll`.
- `assets/og-src.svg` (sumber) + `assets/og.png` (hasil render 1200×630, di-commit oleh workflow).
- `.github/workflows/og-image.yml` — render ulang og.png, trigger manual.
- Terbit: https://edulazycreator-beep.github.io/tamirouter/

## Cara kerja
- Tanpa build step. Harga model ada di array `RATES` (`script.js`) dan tabel/opsi `#calcModel` (`index.html`) — ubah bersamaan, urutan harus sama.
- Semua jalur pendaftaran lewat email `halo@tamirouter.id`; tidak ada nomor WhatsApp di halaman.
- OG image wajib raster: WhatsApp/X/Facebook tidak menampilkan SVG.

## Pelajaran
- Header sticky 66px tanpa `scroll-padding-top` → setiap lompatan anchor berhenti dengan judul section tertutup header. Perbaikan satu baris: `html{scroll-padding-top:82px}` + `[id]{scroll-margin-top:82px}`; turunkan ke 74px di `max-width:900px` (header mobile sama tinggi, tapi beri ruang napas).
- Jangan menaruh perbaikan kecil di `style.css` yang panjang — pakai `style-addon.css` terpisah agar diff mudah dibaca dan risiko merusak aturan lama nol. Konsekuensinya: **setiap halaman wajib memuat dua stylesheet**, termasuk halaman baru. Mudah terlupa → selalu cek daftar `<link>` di semua `.html` setelah menambah file CSS.
- GitHub Pages dengan Jekyll bisa membuang file/folder berawalan `_`; `.nojekyll` menghilangkan risiko itu untuk aset seperti `_check.html` (file uji itu sekarang sudah dihapus).
- SVG tidak bisa jadi `og:image` di WhatsApp/X/Facebook → render ke PNG 1200×630 lewat `rsvg-convert` di Actions, commit hasilnya, lalu workflow `pages` menyusul otomatis. `librsvg2-bin` + `fonts-liberation` cukup; teks SVG yang memakai font sistem akan jatuh ke Liberation Sans — aman karena tidak ada teks yang perlu presisi.
- Menaruh teks pada SVG pratinjau: pakai `font-family` berantai (`Helvetica Neue, Arial, sans-serif`) agar tidak jatuh ke font aneh di runner Linux.
- Ikon sosial dengan `href="#tanya"` adalah tautan mati yang menipu — lebih jujur mengarahkan ke `mailto:`, `#status`, dan beranda sampai akun resmi ada.
- `id` ganda (`section#model` vs `select#model`) → `getElementById` diam-diam mengembalikan `<section>`, kalkulator & FAQ mati → beri id unik (`#calcModel`) dan cek daftar id sebelum menaruh JS.
- Literal `\n` di dalam CSS mematikan seluruh rule setelahnya → tulis newline asli di CSS.
- `git clone`/`curl` ke github.com & raw.githubusercontent sering timeout di runner → unduh via `cdn.jsdelivr.net/gh/owner/repo@main/...`.
- `.nav{margin-left:8px}` dari aturan desktop tetap aktif saat panel jadi `position:fixed` di mobile → reset `margin-left:0` di dalam media query.
- Menu mobile tanpa backdrop/scroll-lock → konten di belakang tetap terlihat & fokus lolos ke luar panel. Solusi: backdrop button + `body.menu-open{overflow:hidden}` + focus trap Tab.
- Judul hero `clamp(43px,7.1vw,84px)` terlalu besar untuk 320px → di `@media (max-width:560px)` jadi `clamp(27px,11.2vw - 4px,45px)` (≈11vw). Ukur jumlah baris lewat `Range.getClientRects()` (hitung `top` unik), jangan dari screenshot.
- Grid kolom tanpa `minmax(0,1fr)` membuat `pre`/tabel memaksa min-content → halaman bisa di-scroll ke samping.
- Verifikasi responsif wajib ukur `documentElement.scrollWidth == clientWidth` **dan** hitung elemen dengan `right > clientWidth` di tiap lebar (280–1440).
- `.btn-ghost` dipakai di nav mobile tapi tak ada di CSS → tombol "Masuk" tanpa gaya. Periksa setiap kelas yang dipakai di HTML benar-benar ada di CSS.
- `--hair` 1,28:1 terlalu pucat → `#8f978a` (3,0:1 di ground). Kontras ukur dari render (Playwright), bukan dari nilai token.
- 2026-12-16 — Font Google di-self-host: 6 woff2 subset latin (±109 KB) di `assets/fonts`, `@font-face` lokal + `preload` 2 file kritis.
