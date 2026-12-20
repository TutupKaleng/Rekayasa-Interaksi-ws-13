# DESIGN-SYSTEM: Sistem Desain KlirPay

Dokumen ini menjelaskan token visual dan komponen yang dipakai di KlirPay. Nilai di sini mengikuti `src/styles.css`. Prinsip UX ada di `UX-SPEC.md`, dan perilaku interaksi di `INTERACTION-SPEC.md`.

## 1. Prinsip Visual

1. **Fungsi di atas dekorasi.** Tampilan sederhana, monokrom, dan warna dipakai hanya untuk makna (status).
2. **Satu aksi utama per layar.** Tombol utama paling gelap; tombol sekunder lebih ringan.
3. **Status tidak bergantung pada warna.** Selalu disertai ikon dan teks.
4. **Konsisten.** Satu komponen untuk satu fungsi.

## 2. Token Warna

Mengikuti pengaturan tema perangkat (`prefers-color-scheme`). Kolom kontras adalah rasio terhadap latar kartu (minimum 4,5:1 untuk teks).

| Token | Terang | Gelap | Kegunaan | Kontras terang | Kontras gelap |
|---|---|---|---|---|---|
| `--bg` | `#f4f4f4` | `#161616` | Latar halaman | - | - |
| `--card` | `#ffffff` | `#222222` | Latar kartu dan kolom input | - | - |
| `--ink` | `#1d1d1d` | `#f0f0f0` | Teks utama, garis tombol | 16.86 | 13.96 |
| `--mute` | `#5c5c5c` | `#b0b0b0` | Teks sekunder dan label | 6.69 | 7.34 |
| `--ok` | `#1e6b36` | `#7fd194` | Status Berhasil | 6.54 | 8.67 |
| `--wait` | `#8a5a00` | `#e6b84d` | Status Diproses, cincin fokus | 5.93 | 8.58 |
| `--bad` | `#b3261e` | `#ff8a80` | Status Gagal dan pesan error | 6.54 | 6.97 |
| `--line` | `#b8b8b8` | `#555555` | Garis kartu dan pemisah | - | - |
| `--acc` | `#1d1d1d` | `#f0f0f0` | Tombol utama (latar) | - | - |

## 3. Tipografi

| Elemen | Ukuran | Berat | Catatan |
|---|---|---|---|
| Font | `system-ui` (tumpukan font sistem) | | Tanpa font eksternal |
| Teks isi | 16 px | 400 | Tinggi baris 1,45 |
| Judul layar (h1) | 1,25 rem | 700 | Menerima fokus saat pindah layar |
| Saldo | 1,8 rem | 700 | |
| Total potongan | 1,25 rem | 700 | Paling menonjol di layar konfirmasi dan bukti |
| Status besar | 1,6 rem | 700 | Layar Status transaksi |
| Teks sekunder, label | 0,9 rem | 400 | Warna `--mute` |

## 4. Spasi, Bentuk, dan Ukuran

| Aspek | Nilai |
|---|---|
| Lebar maksimum konten | 420 px (satu kolom, mobile first) |
| Jarak antar elemen | 10 px |
| Padding kartu | 10 px 12 px |
| Radius | Kartu 12 px, tombol dan input 10 px, nominal cepat 22 px |
| Garis | 1 px (kartu), 1,5 px (tombol dan input), 2 px (status dan banner) |
| Target sentuh minimum | 44 x 44 px (tombol utama 48 px) |

## 5. Komponen

| Komponen | Deskripsi | Aturan penggunaan |
|---|---|---|
| Tombol utama | Latar `--acc`, teks `--bg`, tinggi 48 px | Maksimal satu per layar; teks dari microcopy baku |
| Tombol sekunder | Garis 1 px, latar transparan, tinggi 44 px | Aksi alternatif (Ubah data, Bagikan bukti) |
| Tombol kembali | Kotak 44 x 44 px dengan panah | Ada di semua layar lanjutan; `aria-label="Kembali"` |
| Nominal cepat (chip) | Pil dengan garis 1,5 px | Mengisi nominal tanpa mengetik |
| Kartu | Latar `--card`, garis `--line` | Mengelompokkan informasi terkait |
| Baris rincian | Label kiri (`--mute`), nilai kanan, pemisah putus-putus | Baris total memakai gaya tebal dan besar |
| Lencana status | Ikon + label, warna sesuai status | Dipakai di daftar dan bukti transaksi |
| Kotak status | Kartu dengan garis berwarna, ikon dan label besar | Layar Status; `role="status"`, `aria-live="polite"` |
| Kolom input | Label terlihat, tinggi 48 px, garis tebal merah saat tidak valid | `aria-invalid` dan pesan error di bawah kolom |
| Pesan error | Teks `--bad` tebal, `role="alert"` | Pola: apa, kenapa, langkah perbaikan |
| Banner notifikasi | Tombol lebar penuh di atas layar, menempel saat scroll | Dapat diklik untuk membuka bukti transaksi |
| Toast | Kotak gelap di bawah layar | Konfirmasi singkat (misalnya bukti siap dibagikan) |
| Indikator PIN | Enam lingkaran, terisi sesuai digit | `role="img"` dengan label jumlah digit |
| Papan angka | Grid 3 kolom, tombol 56 px | Mendukung keyboard fisik |
| Lipatan pengaturan | Elemen `details` dengan garis putus-putus | Menyembunyikan pengaturan simulasi agar beranda sederhana |

## 5a. Pemetaan Status

| Status | Ikon | Label | Warna | Animasi |
|---|---|---|---|---|
| Diproses | Lingkaran putus-putus | Diproses | `--wait` | Berputar (nonaktif bila `prefers-reduced-motion`) |
| Berhasil | Tanda centang | Berhasil | `--ok` | Tidak ada |
| Gagal | Tanda silang | Gagal | `--bad` | Tidak ada |

## 6. Aksesibilitas

- Cincin fokus 3 px berwarna `--wait` dengan jarak 2 px pada semua elemen interaktif.
- Semua fungsi dapat dipakai dengan keyboard; fokus dipindah ke judul saat pindah layar.
- Setiap kolom input memiliki label terlihat.
- Animasi dinonaktifkan pada `prefers-reduced-motion`.
- Responsif dari lebar 320 px.

## 7. Dilarang

- Menambah warna di luar token di atas.
- Menandai status hanya dengan warna.
- Menggunakan lebih dari satu tombol utama pada satu layar.
- Memakai ukuran target sentuh di bawah 44 px.

## Riwayat Perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | Desember 2026 | Versi awal, disusun dari `src/styles.css` |
