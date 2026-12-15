# tamirouter

Landing page SaaS untuk **tamirouter** — layanan jual token AI (kredit prabayar / pay-as-you-go) untuk banyak model AI dalam satu API.

## Struktur

- `index.html` — seluruh halaman + CSS di dalam `<style>` (token warna/ukuran di `:root`)
- `script.js` — kalkulator simulasi biaya token + perilaku akordeon FAQ
- `README.md` — catatan proyek

## Bagian halaman

1. Navbar sticky + logo
2. Hero dengan mockup dasbor saldo kredit
3. Baris logo penyedia model AI
4. Fitur (6 kartu)
5. Cara kerja (3 langkah)
6. Paket kredit: Coba Dulu Rp 25.000 · Produk Rp 100.000 · Skala Rp 500.000
7. Daftar model & tarif per 1K token + simulasi biaya interaktif
8. FAQ akordeon (6 pertanyaan)
9. CTA penutup (WhatsApp) + footer

## Yang perlu diganti sebelum dipakai sungguhan

- Nomor WhatsApp: cari `6281234567890` di `index.html` (2 tempat: CTA dan footer)
- Email: `halo@tamirouter.id`
- Tarif per model di tabel `#model` dan opsi `<select id="calcModel">` pada kalkulator (format `masuk,keluar` per 1K token)
- Endpoint API contoh: `https://api.tamirouter.id/v1`
- Nama penyedia di baris logo masih teks biasa — ganti dengan logo resmi bila sudah ada lisensi pemakaian

## Cara mengubah tarif kalkulator

Setiap `<option>` pada `#model` berisi dua angka dipisah koma: `tarif_masuk,tarif_keluar` per 1.000 token dalam Rupiah. Contoh `<option value="8,32">GPT-4o mini</option>`.

## Deploy

Statis murni, tanpa build step. GitHub Pages dari branch `main` folder `/`.

## Pelajaran

- Panggilan tool besar terpotong batas output → tulis satu file per panggilan dan pecah file panjang: kerangka dulu, lalu isi bagian dengan `github_edit_file`.
- Belum ada masalah tampilan/link yang ditemukan; verifikasi dilakukan dengan membuka halaman langsung di browser (mobile + desktop).
