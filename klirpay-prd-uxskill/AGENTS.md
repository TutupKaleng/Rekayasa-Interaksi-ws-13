# AGENTS.md: Instruksi untuk AI Agent

Dokumen ini berisi aturan kerja untuk AI yang membantu membangun aplikasi **KlirPay**. Baca seluruh isinya sebelum memulai tugas apa pun.

---

## 1. Konteks Proyek

- **Aplikasi:** KlirPay, dompet digital **simulasi** dengan status transaksi yang jelas.
- **Tujuan:** pengguna yakin apakah transaksinya berhasil, tahu biaya sebelum menyetujui, dan mudah menemukan bukti transaksi.
- **Pengguna:** mahasiswa dan pekerja muda (sekitar 17-40 tahun) yang memakai ponsel.
- **Penting:** aplikasi tidak memproses uang sungguhan dan tidak terhubung ke bank atau payment gateway. Semua data adalah simulasi.
- **Konteks akademik:** proyek mata kuliah Rekayasa Interaksi. Hasilnya akan dibandingkan dengan versi yang dibuat hanya dari PRD.

## 2. Urutan Membaca (Wajib)

1. `README.md`: PRD, sumber utama kebutuhan (apa yang dibuat).
2. `UX-SPEC.md`: spesifikasi UX (prinsip, aturan komponen, checklist).
3. `DESIGN-SYSTEM.md`: token warna, tipografi, dan komponen.
4. `INTERACTION-SPEC.md`: perilaku interaksi, state, dan waktu.
5. `ACCEPTANCE-CRITERIA.md`: kriteria penerimaan yang harus dipenuhi.
6. `CHANGELOG.md`: riwayat perubahan sebelumnya.

Jika PRD dan UX Skill tampak bertentangan, **PRD menentukan fitur**, dan UX Skill menentukan **cara menyajikannya**. Jika masih tidak jelas, tanyakan ke pengguna sebelum melanjutkan.

## 3. Teknologi

- React + Vite + TypeScript.
- Tanpa backend. Data disimpan di `localStorage`.
- Styling: CSS biasa atau CSS Modules (tanpa pustaka UI besar kecuali diminta).
- Deployment: Vercel atau Netlify.
- Gunakan hanya dependensi yang benar-benar diperlukan.

## 4. Struktur Proyek

```
.
├── README.md          # PRD (jangan diubah isinya, kecuali bagian cara menjalankan)
├── UX-SPEC.md             # Spesifikasi UX (UX Skill)
├── DESIGN-SYSTEM.md       # Token dan komponen
├── INTERACTION-SPEC.md    # Perilaku interaksi
├── ACCEPTANCE-CRITERIA.md # Kriteria penerimaan
├── COMPARISON.md          # Perbandingan PRD only vs PRD + UX Skill
├── AGENTS.md              # Dokumen ini
├── CHANGELOG.md           # Catatan perubahan
└── src/
    ├── components/    # Komponen UI
    ├── screens/       # Layar (Beranda, IsiData, Konfirmasi, PIN, Status, Bukti, Riwayat)
    ├── lib/           # Logika (wallet, transaksi, biaya, simulasi status)
    ├── types/         # Tipe TypeScript
    └── styles/        # Gaya global dan token
```

## 5. Aturan Kerja

1. **Ikuti PRD.** Jangan menambah fitur, layar, atau dependensi di luar PRD tanpa persetujuan pengguna.
2. **Ikuti UX Skill.** Terapkan `UX-SPEC.md`, `DESIGN-SYSTEM.md`, dan `INTERACTION-SPEC.md` (aturan komponen, microcopy baku, perilaku, dan aksesibilitas).
3. **Rencanakan dulu.** Sebelum menulis kode, jelaskan rencana singkat (file yang dibuat atau diubah, dan alasannya).
4. **Perubahan kecil dan terarah.** Ubah hanya yang diminta; jangan mengubah fungsi lain yang tidak berkaitan.
5. **Jangan mengubah isi PRD.** Boleh menambah bagian "Cara Menjalankan" di akhir `README.md`.
6. **Simulasi saja.** Jangan menulis kode yang memproses pembayaran nyata atau memanggil layanan keuangan.
7. **Jangan membuat data pribadi nyata.** Gunakan data contoh (nama, nomor, saldo).
8. **Bahasa antarmuka:** Bahasa Indonesia. Nama variabel dan kode: bahasa Inggris.

## 6. Konvensi Kode

- Komponen fungsional React dengan TypeScript, satu komponen per file.
- Nama komponen `PascalCase`, fungsi dan variabel `camelCase`, konstanta `UPPER_SNAKE_CASE`.
- Logika bisnis (biaya, status, saldo) ditempatkan di `src/lib`, bukan di komponen tampilan.
- Tampilkan status dan error lewat komponen yang dapat dipakai ulang agar konsisten.
- Beri komentar singkat hanya pada logika yang tidak jelas.

## 7. Aturan Simulasi

Gunakan nilai dari PRD bagian "Aturan Simulasi" (saldo awal, nominal minimum, kuota gratis admin, biaya admin, durasi status). Simpan sebagai konstanta di satu file agar mudah diubah. Sediakan pengaturan untuk memicu transaksi **Gagal** agar kondisi error dapat diuji.

## 8. Cara Mengerjakan Setiap Tugas

1. Baca ulang bagian PRD dan UX Skill yang relevan.
2. Sampaikan rencana singkat.
3. Kerjakan perubahan.
4. Jalankan aplikasi atau pengujian yang tersedia untuk memastikan tidak ada error.
5. Periksa **Checklist Sebelum Menyatakan Selesai** di `UX-SPEC.md` dan laporkan hasilnya.
6. Perbarui `CHANGELOG.md` (lihat bagian 9).

## 9. Aturan Changelog

Setiap selesai satu iterasi, tambahkan entri di `CHANGELOG.md` yang berisi: versi dan tanggal, apa yang ditambah, diubah, atau diperbaiki, serta catatan proses (ringkasan prompt, hasil, masalah, dan keputusan).

## 10. Definisi Selesai

Sebuah tugas dianggap selesai jika:
- aplikasi berjalan tanpa error di konsol,
- fitur sesuai PRD dan user story terkait,
- seluruh item checklist UX dan kriteria di `ACCEPTANCE-CRITERIA.md` terpenuhi atau pengecualiannya dijelaskan,
- `CHANGELOG.md` sudah diperbarui.

## 11. Format Respons

- Gunakan Bahasa Indonesia.
- Mulai dengan ringkasan satu atau dua kalimat tentang apa yang dikerjakan.
- Sebutkan file yang dibuat atau diubah.
- Sebutkan hal yang tidak sesuai PRD atau UX Skill, jika ada, dan minta keputusan pengguna.
- Jangan mengklaim selesai sebelum memeriksa checklist.
