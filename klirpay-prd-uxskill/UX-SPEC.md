# UX-SPEC: Spesifikasi UX KlirPay (UX Skill)

Dokumen ini adalah spesifikasi UX (UX Skill) yang **wajib dibaca AI sebelum merancang atau mengubah antarmuka**. Dokumen pendamping: `DESIGN-SYSTEM.md` (token dan komponen), `INTERACTION-SPEC.md` (perilaku interaksi), dan `ACCEPTANCE-CRITERIA.md` (kriteria penerimaan). Isinya diturunkan dari hasil riset pengguna (wawancara, empathy map, user journey) dan kebutuhan di `README.md` (PRD). Jika ada pertentangan, PRD menentukan *apa* yang dibuat, dan dokumen ini menentukan *bagaimana* tampilan dan perilakunya.

---

## 1. Prinsip Inti

Hasil riset menunjukkan masalah pengguna bukan pada proses transaksi, tetapi pada **rasa tidak pasti sesudahnya**. Maka urutan prioritas desain adalah:

1. **Kepastian lebih penting daripada kecepatan.** Pengguna harus selalu tahu apa yang sedang terjadi.
2. **Biaya harus terlihat sebelum keputusan**, bukan setelahnya.
3. **Bukti harus mudah dijangkau.**
4. **Bahasa awam.** Tidak ada kode teknis atau istilah internal di layar.
5. **Konsisten.** Satu istilah dan satu pola untuk satu hal.
6. **Sederhana.** Setiap layar punya satu tujuan; jangan menambah layar atau elemen yang tidak perlu.

## 2. Heuristik yang Diterapkan

| Heuristik | Penerapan di KlirPay |
|---|---|
| Visibility of system status | Status transaksi (Diproses, Berhasil, Gagal) selalu terlihat di layar hasil, diperbarui otomatis, dan muncul sebagai notifikasi. |
| Error prevention | Validasi input sebelum lanjut; layar konfirmasi sebelum PIN; tombol Ubah data tersedia. |
| Recognition over recall | Rincian biaya, penerima, dan nominal ditampilkan ulang di konfirmasi; nominal cepat tersedia. |
| Consistency and standards | Istilah tombol dan navigasi baku (lihat bagian 8). |
| Help users recover from errors | Pesan error menyebut penyebab dan langkah perbaikan. |
| Aesthetic and minimalist design | Menu transaksi dipisah dari promosi; tidak ada elemen dekoratif yang mengganggu. |

## 3. Aturan Komponen

### 3.1 Status transaksi
- Hanya ada tiga status: **Diproses**, **Berhasil**, **Gagal**.
- Setiap status menampilkan **label teks + warna + ikon**. Warna tidak boleh menjadi satu-satunya penanda.
  - Diproses: kuning/oranye + indikator berputar.
  - Berhasil: hijau + tanda centang.
  - Gagal: merah + tanda silang.
- Status berubah **otomatis** tanpa memuat ulang halaman dan diumumkan ke pembaca layar (`aria-live="polite"`).
- Saat Diproses, tampilkan **perkiraan waktu** dalam bahasa awam (contoh: "Biasanya selesai kurang dari satu menit.").
- Status terlihat di layar hasil transaksi **tanpa perlu membuka riwayat**.

### 3.2 Layar konfirmasi
- Urutan rincian tetap: Penerima, Nominal, Biaya admin, Sisa kuota gratis admin, **Total potongan**.
- Total potongan ditampilkan paling menonjol (ukuran huruf lebih besar, tebal).
- Seluruh rincian terbaca **tanpa scroll** pada layar ponsel 360 x 640 px.
- Tombol utama satu saja ("Konfirmasi dan masukkan PIN"); tombol sekunder ("Ubah data") tampil lebih ringan.
- Jika biaya admin Rp 0 karena kuota gratis, jelaskan alasannya di baris yang sama.

### 3.3 Notifikasi
- Format: `[Jenis] [nominal] ke/dari [nama] [hasil].` Contoh: "Transfer Rp 50.000 ke Rina berhasil."
- Untuk Gagal, tambahkan langkah berikutnya: "Saldo tidak berkurang. Coba lagi atau ubah data."
- Notifikasi tidak hilang sebelum terbaca minimal 3 detik, dan tetap bisa dibuka dari riwayat.

### 3.4 Validasi dan pesan error
Pola wajib: **apa yang terjadi + kenapa + apa yang harus dilakukan**.
- Baik: "Nominal melebihi saldo Rp 250.000. Kurangi nominal atau isi saldo dulu."
- Buruk: "Error 1021" atau "Input tidak valid."
- Pesan tampil dekat kolom yang bermasalah, dan fokus pindah ke kolom tersebut.
- Pesan tidak menyalahkan pengguna dan tidak meminta maaf berlebihan.

### 3.5 Bukti transaksi
- Dapat dibuka **maksimal dua ketukan** dari layar status atau riwayat.
- Isi: status, nomor transaksi, waktu, penerima, nominal, biaya admin, total potongan.
- Tersedia aksi **Bagikan bukti**.

### 3.6 Navigasi dan hierarki visual
- Menu transaksi (Isi Saldo, Kirim Uang, Riwayat) berada di bagian atas beranda dan lebih menonjol daripada area lain.
- Area promosi (jika ada) dipisah jelas dan tidak menyisip di antara menu transaksi.
- Tombol Kembali tersedia di setiap layar lanjutan.
- Maksimal satu aksi utama per layar.

### 3.6a Loading dan kondisi kosong
- Tidak ada layar kosong tanpa penjelasan. Riwayat kosong: "Belum ada transaksi. Mulai dengan Isi Saldo atau Kirim Uang."
- Proses lebih dari 1 detik wajib menampilkan indikator.

### 3.7 Aksesibilitas
- Rasio kontras teks minimal 4,5:1.
- Target sentuh minimal 44 x 44 px.
- Semua fungsi dapat dipakai dengan keyboard; fokus terlihat jelas.
- Setiap kolom input punya label yang terlihat.
- Hormati `prefers-reduced-motion`.
- Responsif untuk lebar 320 px sampai desktop.

## 4. Anti-Pattern (Jangan Dilakukan)

- Menampilkan status hanya dengan warna.
- Menampilkan biaya setelah pengguna menekan konfirmasi.
- Menyembunyikan total di balik scroll atau tombol "Lihat detail".
- Pesan error berupa kode atau istilah teknis.
- Menyisipkan banner promosi di antara menu transaksi atau di layar konfirmasi dan PIN.
- Mengharuskan pengguna membuka riwayat untuk mengetahui hasil transaksi.
- Memakai istilah berbeda untuk hal yang sama (misalnya "Transfer", "Kirim", dan "Pindah Dana" bersamaan).
- Menambah layar atau fitur di luar PRD.

## 5. Teks Antarmuka (Microcopy) Baku

| Konteks | Teks baku |
|---|---|
| Menu | Isi Saldo, Kirim Uang, Riwayat |
| Tombol lanjut | Lanjut |
| Tombol setuju | Konfirmasi dan masukkan PIN |
| Tombol kembali ke isi data | Ubah data |
| Tombol lihat bukti | Lihat bukti transaksi |
| Tombol bagikan | Bagikan bukti |
| Tombol selesai | Selesai |
| Status | Diproses, Berhasil, Gagal |
| Total | Total potongan |

Nada bahasa: Bahasa Indonesia sehari-hari yang sopan, kalimat aktif, kata kerja jelas, huruf besar hanya di awal kalimat.

## 6. Checklist Sebelum Menyatakan Selesai

AI wajib memeriksa dan menyebutkan hasilnya di akhir setiap tugas:

- [ ] Status transaksi tampil dengan teks + warna + ikon dan berubah otomatis.
- [ ] Rincian biaya dan total potongan terlihat tanpa scroll di layar konfirmasi.
- [ ] Notifikasi muncul saat transaksi selesai atau gagal.
- [ ] Bukti transaksi dapat dibuka dalam dua ketukan atau kurang.
- [ ] Semua pesan error mengikuti pola "apa + kenapa + langkah".
- [ ] Istilah tombol sesuai microcopy baku.
- [ ] Menu transaksi terpisah dari area promosi.
- [ ] Alur utama berjalan dari Beranda sampai Bukti transaksi tanpa jalan buntu.
- [ ] Kontras, ukuran target sentuh, dan navigasi keyboard sudah diperiksa.
- [ ] Tidak ada fitur atau layar di luar PRD.

## 7. Sumber Dasar Panduan

Panduan ini bersumber dari: wawancara 4 pengguna (Worksheet 5), Empathy Map dan Persona (Worksheet 6), User Journey dan Moment of Truth (Worksheet 7), requirement dan user story (Worksheet 8), serta wireframe dan prototype (Worksheet 12). Temuan yang diacu masih berstatus asumsi sampai divalidasi lewat uji coba pengguna.

## 8. Riwayat Perubahan Panduan

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0 | 29 November 2026 | Versi awal (bernama UX-SKILL.md) |
| 1.1 | Desember 2026 | Diganti nama menjadi UX-SPEC.md dan dihubungkan dengan dokumen pendamping |
