# tamirouter

Landing page SaaS untuk **tamirouter** — layanan jual token AI (kredit prabayar / pay-as-you-go) untuk banyak model AI dalam satu API.

Terbit di GitHub Pages: <https://edulazycreator-beep.github.io/tamirouter/>

## Struktur

| File | Isi |
| --- | --- |
| `index.html` | halaman utama (hero, fitur, paket, kalkulator, status, FAQ, CTA) |
| `legal.html` | Syarat & Ketentuan + Kebijakan Privasi + kebijakan refund |
| `404.html` | halaman 404 bermerek (dipakai otomatis oleh GitHub Pages) |
| `style.css` | seluruh gaya; token warna/ukuran di `:root` |
| `style-addon.css` | tambahan kecil: `scroll-padding-top` untuk anchor + gaya halaman 404 |
| `script.js` | kalkulator biaya token + menu mobile + akordeon FAQ |
| `robots.txt`, `sitemap.xml` | untuk mesin pencari |
| `gen.py` | generator `assets/hero-pixel.svg` dan `assets/favicon.svg` (jalankan lokal, bukan bagian build) |
| `assets/og-src.svg` → `assets/og.png` | gambar pratinjau saat tautan dibagikan (1200×630) |
| `.github/workflows/og-image.yml` | merender ulang `og.png` dari `og-src.svg` (manual, tab Actions) |

## Bagian halaman (`index.html`)

1. Navbar sticky + logo
2. Hero dengan ilustrasi piksel dan 3 angka kunci
3. Baris penyedia model AI
4. Kenapa tamirouter (3 baris bergantian dengan mockup UI)
5. Cara mulai (3 langkah)
6. Testimoni (masih contoh ilustrasi, diberi label jujur)
7. Paket kredit: Coba Dulu Rp 25.000 · Produk Rp 100.000 · Skala Rp 500.000
8. Kalkulator biaya interaktif
9. Status layanan
10. FAQ akordeon
11. CTA penutup + footer

## Yang perlu diganti sebelum dipakai sungguhan

- **Email** `halo@tamirouter.id` — dipakai di CTA, FAQ, footer, dan `legal.html`. Pastikan domainnya aktif, kalau tidak semua tautan `mailto:` tidak terkirim.
- **Tarif per model** — ubah di dua tempat sekaligus: array `RATES` di `script.js` dan opsi `<select id="calcModel">` di `index.html` (urutan harus sama).
- **Harga paket** di bagian `#harga`.
- **Endpoint API contoh** `https://api.tamirouter.id/v1`.
- **Angka status layanan** dan tanggal insiden di `#status` (diperbarui manual).
- **Nama penyedia** di baris logo masih teks biasa — ganti dengan logo resmi bila sudah ada izin pemakaian.
- **Ikon sosial footer** saat ini mengarah ke `mailto:`, `#status`, dan `index.html` (semua berfungsi). Ganti dengan URL asli begitu akun resmi ada.

> Catatan: nomor WhatsApp `6281234567890` yang disebut versi README lama **sudah tidak ada** di halaman. Semua jalur pendaftaran sekarang lewat email.

## URL kanonis

Semua metadata memakai `https://edulazycreator-beep.github.io/tamirouter/`. Bila suatu saat pindah ke domain sendiri, ganti di:

- `index.html` — `canonical`, `og:url`, `og:image`, `twitter:image`
- `legal.html` — idem
- `sitemap.xml`, `robots.txt`
- `404.html` — semua tautan absolut `/tamirouter/...`

## Cara mengubah tarif kalkulator

Array `RATES` di `script.js` berisi pasangan `[masukan, keluaran]` per 1.000 token dalam Rupiah, berurutan sesuai opsi `<select>`. Contoh entri pertama `[2.3, 9.1]` = GPT-4o mini.

## Deploy

Statis murni, tanpa build step. GitHub Pages dari branch `main`, folder `/`. Setiap push ke `main` memicu build Pages otomatis (1–2 menit).

## Verifikasi cepat setelah mengubah halaman

1. Klik tiap tautan nav (Model, Harga, Cara mulai, FAQ) — judul section **tidak boleh** tertutup header (sudah dijaga `scroll-padding-top:82px`).
2. Buka di lebar 320 px — tidak boleh ada scroll ke samping.
3. Cek kalkulator: ganti model dan geser slider, angka harus berubah.
4. Buka URL ngawur (mis. `/tamirouter/abc`) — harus muncul halaman 404, bukan putih polos.
