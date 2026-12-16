/* tamirouter — SATU SUMBER DATA model & tarif.
 *
 * Tarif dalam Rupiah per 1.000 token: { in: masukan, out: keluaran }.
 * Tambah satu entri di sini → tabel tarif, dropdown kalkulator, dan SEMUA
 * angka "N model" di halaman ikut berubah otomatis. Tidak ada angka model
 * yang perlu diubah manual di HTML lagi.
 */
window.TAMIR_MODELS = [
  { label: 'GPT-4o mini',      vendor: 'OpenAI',    in: 2.3,  out: 9.1,   tag: 'termurah' },
  { label: 'GPT-4o',           vendor: 'OpenAI',    in: 36.5, out: 146,   tag: '' },
  { label: 'Claude Sonnet 4',  vendor: 'Anthropic', in: 46.9, out: 234.2, tag: '' },
  { label: 'Claude Haiku 3.5', vendor: 'Anthropic', in: 12.5, out: 62.5,  tag: '' },
  { label: 'Gemini 2.0 Flash', vendor: 'Google',    in: 1.2,  out: 4.6,   tag: 'termurah' },
  { label: 'Gemini 2.5 Pro',   vendor: 'Google',    in: 19.5, out: 78,    tag: '' },
  { label: 'DeepSeek V3',      vendor: 'DeepSeek',  in: 4.2,  out: 8.4,   tag: '' },
  { label: 'Llama 3.3 70B',    vendor: 'Meta',      in: 3.3,  out: 4.4,   tag: '' }
];

/* Konfigurasi formulir pendaftaran.
 * Kosongkan FORM_ENDPOINT untuk mode email (mailto).
 * Isi dengan URL endpoint (mis. Formspree/Tally/Apps Script) bila nanti
 * ingin kiriman masuk tanpa membuka aplikasi email. Contoh:
 *   window.TAMIR_FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx';
 */
window.TAMIR_FORM_ENDPOINT = '';
window.TAMIR_EMAIL = 'halo@tamirouter.id';
