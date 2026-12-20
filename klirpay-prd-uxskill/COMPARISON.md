# COMPARISON: Perbandingan PRD Only dan PRD + UX Skill

Dokumen ini membandingkan dua aplikasi KlirPay yang dibuat dari **PRD yang sama** (`README.md` identik di kedua repositori).

| | Versi A: PRD Only | Versi B: PRD + UX Skill |
|---|---|---|
| Masukan untuk AI | `README.md` (PRD) | `README.md` + `UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md`, `AGENTS.md` |
| Teknologi | React + Vite + TypeScript, `localStorage` | Sama |
| Alat AI | Claude (chat di claude.ai) | Sama |
| Fitur | 7 layar dan fungsi sesuai PRD | Sama |

## 1. Perbedaan Implementasi

| Aspek | Versi A | Versi B |
|---|---|---|
| Penanda status | Teks + warna + simbol teks pada lencana kecil | Ikon SVG + teks + warna, ditampilkan **besar** di layar Status |
| Transaksi gagal | Tombol "Ubah data" | Tombol utama **"Coba lagi"** ke konfirmasi dengan data tetap terisi, lalu "Ubah data" |
| Layar Status saat Diproses | Tombol "Lihat bukti transaksi" nonaktif | Tombol bukti tidak ditampilkan; pengguna diberi penjelasan dan boleh kembali ke beranda |
| Error input | Pesan di bawah form | Pesan dekat kolom, fokus pindah ke kolom, kolom ditandai (`aria-invalid`) |
| Nominal | Angka polos saat diketik | Otomatis berformat ribuan |
| Hierarki tombol | Tombol sekunder sama berat dengan tombol lain | Satu tombol utama; tombol sekunder lebih ringan; area tombol menempel di bawah layar |
| Notifikasi | Banner 5 detik; riwayat hanya menampilkan status | Banner 7 detik; riwayat menampilkan status dan pesan notifikasi |
| Beranda | Pengaturan simulasi selalu terlihat | Pengaturan simulasi dilipat; menu transaksi paling atas |
| Keyboard | Papan angka layar saja | Papan angka layar dan keyboard fisik; fokus pindah ke judul tiap layar |
| Kontras garis | Garis kartu `#c9c9c9` | Garis kartu `#b8b8b8` (lebih jelas) |

## 2. Perbandingan Objektif

| Metrik | Versi A | Versi B |
|---|---|---|
| Baris kode (`src`, TSX + CSS + TS) | 256 | 307 |
| Ukuran JS hasil build | 152,26 kB (gzip 49,02 kB) | 153,98 kB (gzip 49,50 kB) |
| Ukuran CSS hasil build | 3,61 kB (gzip 1,29 kB) | 4,40 kB (gzip 1,47 kB) |
| Dependensi runtime | React, React DOM | Sama |
| Dokumen pendukung | README, CHANGELOG | README, CHANGELOG, AGENTS, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA, COMPARISON |

Biaya tambahan versi B kecil (sekitar 51 baris kode dan 1,7 kB JS) dibanding perbaikan UX yang didapat.

## 3. Evaluasi terhadap Checklist UX-SPEC

Hasil pembacaan kode (belum pengujian manual di peramban). Ya = terpenuhi, Sebagian = terpenuhi dengan kekurangan, Tidak = belum.

| Butir checklist | A | B |
|---|---|---|
| Status teks + warna + ikon dan berubah otomatis | Ya | Ya |
| Status terlihat tanpa membuka riwayat | Ya | Ya |
| Notifikasi muncul saat transaksi selesai atau gagal | Ya | Ya |
| Notifikasi tetap dapat dilihat di riwayat | Sebagian (status saja) | Ya |
| Bukti dapat dibuka maksimal 2 ketukan | Ya | Ya |
| Pesan error pola "apa + kenapa + langkah" | Ya | Ya |
| Fokus pindah ke kolom bermasalah | Tidak | Ya |
| Pemulihan setelah gagal (Coba lagi) | Sebagian | Ya |
| Satu tombol utama per layar dan hierarki tombol jelas | Sebagian | Ya |
| Istilah tombol sesuai microcopy baku | Ya | Ya |
| Seluruh alur dapat dilakukan dengan keyboard (termasuk PIN) | Sebagian | Ya |
| Fokus dipindah ke judul saat pindah layar | Tidak | Ya |
| Kontras teks minimal 4,5:1 | Ya | Ya |
| Total potongan tanpa scroll pada 360 x 640 px | Belum diverifikasi | Belum diverifikasi |

Ringkasan (14 butir): versi A memenuhi 7 butir penuh, 4 sebagian, 2 tidak, dan 1 belum diverifikasi. Versi B memenuhi 13 butir penuh dan 1 belum diverifikasi.

## 4. Hasil Pengujian Pengguna

Diisi dari kuesioner pada folder pengujian UX (lihat `pengujian-ux/`).

| Ukuran | Versi A | Versi B |
|---|---|---|
| Jumlah responden | [isi] | [isi] |
| Skor SUS rata-rata (0-100) | [isi] | [isi] |
| Rata-rata "yakin dengan status transaksi" (1-5) | [isi] | [isi] |
| Rata-rata "paham rincian biaya" (1-5) | [isi] | [isi] |
| Rata-rata "mudah menemukan bukti transaksi" (1-5) | [isi] | [isi] |
| Versi yang lebih disukai (jumlah responden) | [isi] | [isi] |

## 5. Kesimpulan

[Isi setelah hasil kuesioner tersedia: versi mana yang unggul, pada aspek apa, dan apakah selisihnya sejalan dengan evaluasi checklist.]

## 6. Keterbatasan

- Kedua versi ditulis oleh AI yang sama dalam satu percakapan, dan versi B dibuat setelah versi A. Pengetahuan AI tentang UX dapat memengaruhi versi A juga, sehingga selisihnya mungkin lebih kecil dibanding bila dua AI terpisah dipakai.
- Evaluasi checklist di bagian 3 dilakukan dari pembacaan kode, bukan pengujian manual.
- Jumlah responden kecil sehingga hasil kuesioner bersifat indikatif, bukan bukti statistik.
- Aplikasi adalah simulasi tanpa transaksi nyata.
