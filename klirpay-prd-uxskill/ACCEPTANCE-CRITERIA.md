# ACCEPTANCE-CRITERIA: Kriteria Penerimaan KlirPay

Kriteria penerimaan berikut diturunkan dari user story di `README.md` (PRD) dan aturan di `UX-SPEC.md`. Setiap kriteria berformat **Given / When / Then** agar dapat diuji. Kolom **Hasil uji** diisi setelah pengujian manual (centang bila lulus).

> Aplikasi adalah simulasi. Nilai saldo, biaya, dan waktu mengikuti bagian "Aturan Simulasi" di PRD.

## US-1: Status transaksi diperbarui otomatis

| ID | Kriteria | Hasil uji |
|---|---|---|
| AC-1.1 | **Given** pengguna menyelesaikan PIN, **When** transaksi dibuat, **Then** layar Status menampilkan "Diproses" dengan ikon, label, dan perkiraan waktu. | [ ] |
| AC-1.2 | **Given** transaksi Diproses (mode normal), **When** sekitar 2,5 detik berlalu, **Then** status berubah menjadi "Berhasil" tanpa memuat ulang halaman. | [ ] |
| AC-1.3 | **Given** mode "transaksi gagal" aktif, **When** sekitar 2,5 detik berlalu, **Then** status berubah menjadi "Gagal" dan pesan menyebut saldo tidak berkurang. | [ ] |
| AC-1.4 | **Given** status berubah, **When** pengguna memakai pembaca layar, **Then** perubahan diumumkan (`aria-live`). | [ ] |
| AC-1.5 | **Given** status Berhasil atau Gagal, **When** layar Status dilihat, **Then** status terlihat tanpa membuka Riwayat. | [ ] |

## US-2: Status isi saldo dan perkiraan waktu

| ID | Kriteria | Hasil uji |
|---|---|---|
| AC-2.1 | **Given** pengguna memilih Isi Saldo dan memasukkan nominal valid, **When** transaksi dibuat, **Then** layar Status menampilkan "Diproses" beserta perkiraan waktu dalam bahasa awam. | [ ] |
| AC-2.2 | **Given** isi saldo Berhasil, **When** status berubah, **Then** saldo di Beranda bertambah sebesar nominal. | [ ] |
| AC-2.3 | **Given** isi saldo Gagal, **When** status berubah, **Then** saldo tidak berubah. | [ ] |

## US-3: Notifikasi setelah transaksi

| ID | Kriteria | Hasil uji |
|---|---|---|
| AC-3.1 | **Given** transaksi selesai, **When** status berubah, **Then** banner notifikasi tampil berisi jenis, nominal, penerima, dan hasil. | [ ] |
| AC-3.2 | **Given** transaksi Gagal, **When** notifikasi tampil, **Then** pesan memuat langkah berikutnya ("Coba lagi atau ubah data"). | [ ] |
| AC-3.3 | **Given** banner tampil, **When** pengguna menekannya, **Then** bukti transaksi terkait terbuka. | [ ] |
| AC-3.4 | **Given** banner sudah hilang, **When** pengguna membuka Riwayat, **Then** pesan notifikasi tetap terlihat pada transaksi tersebut. | [ ] |

## US-4: Rincian biaya sebelum konfirmasi

| ID | Kriteria | Hasil uji |
|---|---|---|
| AC-4.1 | **Given** pengguna menekan Lanjut dengan data valid, **When** layar Konfirmasi tampil, **Then** terlihat Penerima, Nominal, Biaya admin, Sisa kuota gratis admin, dan Total potongan. | [ ] |
| AC-4.2 | **Given** layar Konfirmasi pada ponsel 360 x 640 px, **When** dibuka, **Then** semua rincian terbaca tanpa scroll. | [ ] |
| AC-4.3 | **Given** kuota gratis masih ada, **When** layar Konfirmasi tampil, **Then** biaya admin tertulis "Rp 0 (memakai kuota gratis)". | [ ] |
| AC-4.4 | **Given** kuota gratis habis, **When** layar Konfirmasi tampil, **Then** biaya admin Rp 1.000 dan total potongan = nominal + biaya. | [ ] |
| AC-4.5 | **Given** nominal kosong, kurang dari Rp 1.000, atau melebihi saldo, **When** pengguna menekan Lanjut, **Then** muncul pesan error pola "apa + kenapa + langkah" dan fokus pindah ke kolom bermasalah. | [ ] |

## US-5: Bukti transaksi mudah dibuka

| ID | Kriteria | Hasil uji |
|---|---|---|
| AC-5.1 | **Given** status Berhasil, **When** pengguna menekan "Lihat bukti transaksi", **Then** bukti terbuka dalam 1 ketukan. | [ ] |
| AC-5.2 | **Given** pengguna di Beranda, **When** menekan Riwayat lalu memilih transaksi, **Then** bukti terbuka dalam 2 ketukan. | [ ] |
| AC-5.3 | **Given** bukti terbuka, **When** dilihat, **Then** memuat status, nomor transaksi, waktu, penerima atau jenis, nominal, biaya admin, dan total. | [ ] |
| AC-5.4 | **Given** bukti terbuka, **When** pengguna menekan "Bagikan bukti", **Then** muncul pesan konfirmasi atau dialog berbagi. | [ ] |

## Kriteria UX Umum

| ID | Kriteria | Hasil uji |
|---|---|---|
| AC-U1 | Status memakai teks + warna + ikon (tidak hanya warna). | [ ] |
| AC-U2 | Istilah tombol sesuai microcopy baku di `UX-SPEC.md`. | [ ] |
| AC-U3 | Satu tombol utama per layar. | [ ] |
| AC-U4 | Target sentuh minimal 44 x 44 px. | [ ] |
| AC-U5 | Seluruh alur dapat dilakukan dengan keyboard; PIN dapat diisi lewat keyboard fisik. | [ ] |
| AC-U6 | Kontras teks minimal 4,5:1 pada tema terang dan gelap (lihat `DESIGN-SYSTEM.md`). | [x] dihitung |
| AC-U7 | Alur Beranda sampai Bukti transaksi dapat diselesaikan tanpa jalan buntu. | [ ] |
| AC-U8 | Tidak ada fitur atau layar di luar PRD. | [ ] |

## Riwayat Perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | Desember 2026 | Versi awal |
