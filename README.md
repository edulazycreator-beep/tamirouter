# tamirouter

Landing page SaaS untuk **tamirouter** — layanan jual token AI (kredit prabayar / pay-as-you-go) untuk banyak model AI dalam satu API.

Terbit di GitHub Pages: <https://edulazycreator-beep.github.io/tamirouter/>

## Struktur

| File | Isi |
| --- | --- |
| `index.html` | halaman utama: hero, fitur, model & tarif, paket, kalkulator, status, FAQ, formulir pendaftaran |
| `docs.html` | dokumentasi API: auth, contoh curl/Python/Node, endpoint, streaming, router, kode error |
| `legal.html` | Syarat & Ketentuan + Kebijakan Privasi + kebijakan refund |
| `404.html` | halaman 404 bermerek (dipakai otomatis oleh GitHub Pages) |
| **`models.js`** | **satu-satunya sumber data model & tarif** + konfigurasi formulir |
| `script.js` | render tabel tarif, dropdown kalkulator, kalkulator biaya, formulir, menu mobile |
| `style.css` | gaya utama; token warna/ukuran di `:root` |
| `style-addon.css` | `color-scheme`, offset anchor, tabel data, formulir, blok kode, 404, target sentuh 44px |
| `robots.txt`, `sitemap.xml`, `.nojekyll` | untuk mesin pencari & Pages |
| `gen.py` | generator `assets/hero-pixel.svg` + `assets/favicon.svg` (lokal, bukan build) |
| `assets/og-src.svg` → `og.png` | pratinjau tautan 1200×630 |
| `assets/apple-icon-src.svg` → `apple-touch-icon.png` | ikon 180×180 untuk iOS |
| `.github/workflows/og-image.yml` | merender kedua PNG di atas dari SVG sumber |

## Cara mengubah tarif atau menambah model

**Cukup edit satu file: `models.js`.**

```js
window.TAMIR_MODELS = [
  { label: 'GPT-4o mini', vendor: 'OpenAI', in: 2.3, out: 9.1, tag: 'termurah' },
  ...
];
```

- `in` / `out` = Rupiah per 1.000 token (masukan / keluaran).
- `tag` opsional, tampil sebagai label kecil di tabel.
- Setelah itu, **otomatis** ikut berubah: isi tabel tarif, opsi dropdown kalkulator, dan semua angka "N model" di halaman (ditandai `data-model-count`).
- Tidak ada tarif yang ditulis di HTML lagi — jangan menambah angka tarif manual di `index.html`.

## Formulir pendaftaran

Sekarang ada section `#daftar` dengan validasi nama + email (tanpa backend).

- **Mode bawaan (tanpa endpoint):** tombol menyusun email berisi nama, email, paket, catatan, lalu membuka aplikasi email pengguna. Tidak ada data yang tersimpan otomatis.
- **Mode endpoint (disarankan untuk produksi):** isi `window.TAMIR_FORM_ENDPOINT` di `models.js` dengan URL penerima (Formspree, Tally, Google Apps Script, Worker sendiri). Kiriman dikirim via `fetch` JSON tanpa membuka aplikasi email.
- Ubah `window.TAMIR_EMAIL` bila alamat email berubah.

## Yang perlu diganti sebelum dipakai sungguhan

- **Email** `halo@tamirouter.id` — muncul di CTA, FAQ, footer, `legal.html`, `docs.html`, dan fallback formulir. Pastikan domainnya aktif.
- **Harga paket** di `#paket` (masih contoh: 25rb / 100rb / 500rb).
- **Angka status** di `#status` **beserta baris "Diperbarui: …"** — diperbarui manual, jadi ganti tanggalnya setiap kali mengubah angka.
- **Endpoint API contoh** `https://api.tamirouter.id/v1` (di `index.html` dan `docs.html`).
- **Isi dokumentasi** — `docs.html` sekarang mendokumentasikan perilaku yang wajar untuk gateway gaya OpenAI. Pastikan cocok dengan implementasi sungguhan sebelum dipublikasikan.
- **Nama penyedia** di baris logo masih teks biasa; ganti dengan logo resmi bila sudah ada izin.
- **Ikon sosial footer** saat ini ke `mailto:`, `#status`, dan beranda — ganti dengan URL akun resmi begitu ada.

## URL kanonis

Metadata memakai `https://edulazycreator-beep.github.io/tamirouter/`. Bila pindah domain, ganti di `index.html`, `docs.html`, `legal.html` (`canonical`, `og:url`, `og:image`, `twitter:image`), `sitemap.xml`, `robots.txt`, dan semua tautan absolut di `404.html`.

## Deploy

Statis murni, tanpa build step. GitHub Pages dari branch `main`, folder `/`. Push ke `main` memicu build Pages (1–2 menit). Workflow `render images` jalan otomatis bila `assets/og-src.svg` atau `assets/apple-icon-src.svg` berubah, dan bisa dipicu manual dari tab Actions.

## Verifikasi cepat setelah mengubah halaman

1. Klik tiap tautan nav (Model & tarif, Harga, Dokumentasi, FAQ) — judul section **tidak boleh** tertutup header (`scroll-padding-top:82px`).
2. Buka `#daftar`, klik **Kirim permintaan** dengan email salah → harus muncul pesan error, bukan kirim.
3. Ganti model di kalkulator dan geser slider → angka berubah; pilihan model harus sama dengan isi tabel tarif.
4. Semua angka "N model" harus sama di hero, kartu paket, dan judul `#tarif`.
5. Lebar 320 px: tidak boleh ada scroll ke samping.
6. URL ngawur (mis. `/tamirouter/abc`) → halaman 404.
