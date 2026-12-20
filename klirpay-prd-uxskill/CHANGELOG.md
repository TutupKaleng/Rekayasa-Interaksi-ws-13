# Changelog

Semua perubahan penting pada proyek **KlirPay** dicatat di file ini.

**Versi repositori ini:** PRD + UX Skill (AI diberi `README.md` (PRD), `UX-SKILL.md`, dan `agent.md`)
**Alat AI:** Claude (chat di claude.ai), bukan AI agent

---

## [Belum dirilis]

### Rencana
- Deploy ke Vercel atau Netlify dan isi link di PRD.
- Uji manual seluruh alur di peramban (terutama layar 360 x 640 px) dan catat temuan.
- Uji coba dengan 3-5 pengguna.

---

## [0.3.0] - Desember 2026

### Ditambahkan
- `ACCEPTANCE-CRITERIA.md`: kriteria penerimaan format Given/When/Then untuk US-1 sampai US-5 dan kriteria UX umum.
- `DESIGN-SYSTEM.md`: token warna (dengan rasio kontras yang dihitung), tipografi, spasi, dan komponen.
- `INTERACTION-SPEC.md`: peta navigasi, state machine transaksi, durasi, keyboard, dan penanganan error.
- `COMPARISON.md`: perbandingan PRD Only dan PRD + UX Skill (implementasi, metrik objektif, evaluasi checklist, dan tempat hasil kuesioner).

### Diubah
- `UX-SKILL.md` diganti nama menjadi `UX-SPEC.md` dan dihubungkan dengan dokumen pendamping.
- `agent.md` diganti nama menjadi `AGENTS.md`, dengan urutan baca dan struktur repo yang diperbarui.
- `README.md`: bagian struktur repositori diperbarui (isi PRD tidak berubah).

### Catatan proses
- Alat AI: Claude (chat di claude.ai), bukan AI agent.
- Alasan: kelengkapan dokumen mengikuti ketentuan penilaian akhir dosen.
- Belum dilakukan: pengujian manual `ACCEPTANCE-CRITERIA.md` di peramban dan kuesioner pengguna.

---

## [0.2.0] - 2026-11-29

### Ditambahkan
- Aplikasi React + Vite + TypeScript sesuai PRD, dengan alur yang sama seperti versi PRD Only: Beranda, Isi Saldo, Kirim Uang, Konfirmasi, PIN (simulasi), Status transaksi otomatis, Notifikasi, Bukti transaksi, Riwayat, pengaturan simulasi gagal.
- Bagian "Cara Menjalankan" di `README.md` (isi PRD tidak diubah).

### Penerapan UX Skill (yang berbeda dari versi PRD Only)
- Status transaksi memakai ikon SVG + label teks + warna, ditampilkan besar pada layar status dan diumumkan lewat `aria-live` (UX Skill 3.1).
- Layar konfirmasi mengikuti urutan baku; total potongan paling menonjol; biaya Rp 0 dijelaskan ("memakai kuota gratis") (3.2).
- Tombol utama hanya satu per layar; tombol sekunder tampil lebih ringan; area tombol menempel di bawah layar (3.2, 3.6).
- Saat transaksi gagal, tombol utama menjadi "Coba lagi" ke layar konfirmasi dengan data tetap terisi (3.3, 3.4).
- Validasi error dekat kolom bermasalah, fokus pindah ke kolom tersebut, dan input ditandai `aria-invalid` (3.4).
- Nominal otomatis diberi pemisah ribuan saat diketik (recognition over recall).
- Notifikasi tampil 7 detik dan pesannya tampil kembali di Riwayat (3.3).
- Pengaturan simulasi dilipat agar beranda tidak ramai; menu transaksi diletakkan paling atas (3.6).
- PIN bisa diisi lewat keyboard fisik; fokus dipindah ke judul setiap pindah layar; target sentuh minimal 44 px; `prefers-reduced-motion` dihormati (3.7).
- Saat transaksi masih diproses, tidak ada tombol bukti yang dinonaktifkan; pengguna diberi tahu bukti tersedia setelah selesai dan boleh kembali ke beranda (anti-pattern: elemen tidak berguna).

### Hasil pemeriksaan checklist UX Skill
- [x] Status dengan teks + warna + ikon, berubah otomatis (diperiksa dari kode).
- [ ] Total potongan terlihat tanpa scroll pada 360 x 640 px: **belum diverifikasi di peramban**; tata letak dirancang agar muat.
- [x] Notifikasi muncul saat transaksi selesai atau gagal.
- [x] Bukti transaksi dapat dibuka: 1 ketukan dari layar status atau notifikasi, 2 ketukan dari Riwayat.
- [x] Pesan error mengikuti pola "apa + kenapa + langkah".
- [x] Istilah tombol sesuai microcopy baku.
- [x] Alur Beranda sampai Bukti transaksi tanpa jalan buntu (diperiksa dari kode, belum diuji manual).
- [x] Kontras warna dihitung: teks terendah 5,39:1 (tema terang) dan 6,97:1 (tema gelap), lebih dari 4,5:1.
- [x] Tidak ada fitur atau layar di luar PRD.

### Catatan proses
- Prompt: meminta aplikasi dibuat dari PRD dengan mengikuti `UX-SKILL.md` dan `agent.md`.
- Hasil: build produksi berhasil (`tsc --noEmit` dan `vite build`).
- Keputusan penafsiran PRD: biaya admin hanya untuk Kirim Uang (PRD tidak merinci biaya untuk Isi Saldo); saldo diperbarui saat transaksi selesai.
- Belum diuji: pengujian manual di peramban dan uji coba dengan pengguna.

---

## [0.1.0] - 2026-11-29

### Ditambahkan
- PRD awal dalam `README.md`.
- `UX-SKILL.md` (panduan UX) dan `agent.md` (instruksi AI).
- `CHANGELOG.md` awal.
