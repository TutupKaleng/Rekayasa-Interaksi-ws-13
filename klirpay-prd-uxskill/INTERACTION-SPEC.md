# INTERACTION-SPEC: Spesifikasi Interaksi KlirPay

Dokumen ini menjelaskan perilaku interaksi aplikasi: navigasi antarlayar, perubahan status transaksi, waktu, keyboard, dan penanganan error. Perilaku ini mengikuti `README.md` (PRD) dan `UX-SPEC.md`, dan sesuai dengan implementasi di `src/`.

## 1. Peta Layar dan Navigasi

Alur utama: **Beranda, Isi data, Konfirmasi, Masukkan PIN, Status transaksi, Bukti transaksi, kembali ke Beranda.**

| Layar | Masuk dari | Aksi | Tujuan |
|---|---|---|---|
| Beranda | Awal, Selesai, Kembali ke beranda | Kirim Uang | Isi data (jenis Kirim Uang) |
| | | Isi Saldo | Isi data (jenis Isi Saldo) |
| | | Riwayat | Riwayat |
| | | Transaksi terakhir | Bukti transaksi |
| Isi data | Beranda, Ubah data | Lanjut (data valid) | Konfirmasi |
| | | Lanjut (data tidak valid) | Tetap di layar, tampil pesan error, fokus ke kolom bermasalah |
| | | Kembali | Beranda |
| Konfirmasi | Isi data, Coba lagi | Konfirmasi dan masukkan PIN | Masukkan PIN |
| | | Ubah data | Isi data |
| | | Kembali | Isi data |
| Masukkan PIN | Konfirmasi | 6 digit terisi | Status transaksi (transaksi dibuat) |
| | | Kembali | Konfirmasi |
| Status transaksi | Masukkan PIN | Lihat bukti transaksi (setelah Berhasil) | Bukti transaksi |
| | | Coba lagi (setelah Gagal) | Konfirmasi |
| | | Ubah data (setelah Gagal) | Isi data |
| | | Kembali ke beranda | Beranda |
| Bukti transaksi | Status, Riwayat, notifikasi, Transaksi terakhir | Selesai | Beranda |
| | | Bagikan bukti | Tetap di layar, tampil toast |
| | | Kembali | Riwayat |
| Riwayat | Beranda | Pilih transaksi | Bukti transaksi |
| | | Kembali | Beranda |

## 2. Status Transaksi (State Machine)

```
Diproses --(2,5 detik, mode normal)--> Berhasil
Diproses --(2,5 detik, mode gagal)---> Gagal
```

| Peristiwa | Dampak pada data |
|---|---|
| Transaksi dibuat | Status Diproses; saldo dan kuota **belum** berubah |
| Berhasil, Kirim Uang | Saldo berkurang sebesar total potongan; bila biaya admin Rp 0 maka kuota gratis berkurang 1 |
| Berhasil, Isi Saldo | Saldo bertambah sebesar nominal |
| Gagal | Saldo dan kuota tidak berubah |
| Selesai (Berhasil atau Gagal) | Notifikasi dibuat dan banner tampil |

Transaksi berstatus Diproses yang tersisa saat aplikasi dimuat ulang akan diselesaikan kembali dengan waktu yang sama.

## 3. Waktu dan Durasi

| Perilaku | Durasi |
|---|---|
| Status Diproses menjadi hasil akhir | 2,5 detik (simulasi) |
| Banner notifikasi tampil | 7 detik, dapat ditutup dengan membuka bukti |
| Toast | 2,5 detik |
| PIN 6 digit terisi menuju Status | 0,2 detik |

## 4. Perilaku per Layar

**Beranda.** Menu transaksi di bagian atas. Pengaturan simulasi dilipat. Kuota gratis admin ditampilkan di kartu saldo.

**Isi data.** Nominal otomatis diberi pemisah ribuan saat diketik. Nominal cepat mengisi kolom dan menghapus pesan error. Validasi saat Lanjut: penerima wajib (Kirim Uang), nominal minimal Rp 1.000, dan nominal ditambah biaya tidak melebihi saldo (Kirim Uang). Pesan error mengikuti pola apa, kenapa, dan langkah perbaikan.

**Konfirmasi.** Urutan baris: Penerima, Nominal, Biaya admin, Sisa kuota gratis admin, Total potongan. Biaya Rp 0 dijelaskan dengan "memakai kuota gratis". Saldo setelah transaksi ditampilkan di bawah kartu.

**Masukkan PIN.** Menerima angka dari papan angka dan keyboard fisik (0-9, Backspace). PIN apa saja diterima (simulasi).

**Status transaksi.** Ikon, label, dan pesan berubah otomatis dan diumumkan ke pembaca layar. Saat Diproses, hanya tombol Kembali ke beranda yang tersedia dan pengguna diberi tahu bahwa bukti tersedia setelah selesai. Saat Berhasil, tombol utama Lihat bukti transaksi. Saat Gagal, tombol utama Coba lagi (data tetap terisi), lalu Ubah data.

**Bukti transaksi.** Menampilkan status, nomor transaksi, waktu, penerima atau jenis, nominal, biaya admin, dan total. Bagikan bukti memakai fitur berbagi perangkat bila tersedia, atau menyalin teks ke papan klip.

**Riwayat.** Daftar transaksi terbaru di atas, dengan status dan pesan notifikasi. Kondisi kosong memakai teks panduan.

## 5. Keyboard dan Fokus

- Fokus dipindahkan ke judul (h1) setiap pindah layar.
- Semua tombol dan kolom dapat dijangkau dengan Tab; cincin fokus selalu terlihat.
- Saat validasi gagal, fokus pindah ke kolom yang bermasalah.
- Pada layar PIN, tombol angka dan Backspace pada keyboard fisik berfungsi.

## 6. Penanganan Error

| Kondisi | Perilaku |
|---|---|
| Penerima kosong | Pesan: "Isi penerima terlebih dahulu." Fokus ke kolom penerima |
| Nominal kosong atau di bawah minimum | Pesan: "Nominal minimal Rp 1.000. Masukkan nominal yang benar." |
| Nominal melebihi saldo | Pesan: "Nominal melebihi saldo Rp X. Kurangi nominal atau isi saldo dulu." |
| Transaksi gagal | Status Gagal, pesan "Saldo tidak berkurang. Coba lagi atau ubah data." dan notifikasi dengan langkah berikutnya |
| Bagikan bukti gagal | Toast: "Bukti belum bisa dibagikan. Coba lagi." |

## 7. Pengaturan Simulasi

- **Buat transaksi berikutnya gagal:** transaksi baru ditandai gagal agar kondisi error dapat diuji.
- **Reset data simulasi:** mengembalikan saldo dan kuota ke nilai awal dan menghapus riwayat (dengan konfirmasi).

## Riwayat Perubahan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | Desember 2026 | Versi awal, disusun dari perilaku di `src/App.tsx` |
