# Portfolio Satrio Wibisono

HTML, CSS, dan JavaScript tanpa framework dan tanpa build. Ekstrak zip, lalu buka `index.html`.

## Struktur
- `index.html`: kerangka, teks Hero, About, Contact
- `css/style.css`: tampilan
- `js/data.js`: **semua konten yang sering berubah**
- `js/app.js`: logika (render, filter, form, animasi)
- `js/decor.js`: hiasan grafis (dibuat otomatis, tidak perlu diedit)
- `foto.jpg`: foto profil, taruh sejajar `index.html` (opsional)

## Yang diedit di `js/data.js`
| Data | Fungsi |
|---|---|
| `PROJECTS` | Kartu proyek. Tombol filter dibuat otomatis dari `category`. Tanpa `url` kartu tidak bisa diklik. |
| `EXPERIENCE`, `EDUCATION` | Pengalaman dan pendidikan. `tools` menampilkan lencana. |
| `SKILLS` | Kartu skill. |
| `HOBBIES` | Baris "Outside work". Isi `link.url` agar tautan muncul. |
| `TOOLS` | Warna lencana bahasa/tool. Tambah entri baru jika perlu. |

## Tambah proyek
Salin satu baris di `PROJECTS`, lalu ubah isinya.

## Catatan
- Alamat email ada di `index.html` dan `js/app.js` (form).
- Animasi selalu aktif; `prefers-reduced-motion` tidak dipakai.
