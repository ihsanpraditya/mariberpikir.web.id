# SKILL.md - Blog Esai Intelektual (Ekonomi, Politik, Sosial)

## 1. IDENTITAS PROJECT
- Nama: Blog Esai Panjang
- Tujuan: Membahas ekonomi, politik, sosial dari sudut pandang objektif, intelektual, berbasis data & sumber.
- Bukan portal berita. Bukan blog opini marah-marah. Fokus ke kedalaman, bukan kecepatan.
- Target pembaca: Orang yang mau baca 15-20 menit, bukan scroll 1 menit.

## 2. TECH STACK (WAJIB IKUTI INI)
- Package Manager: pnpm
- Framework: Astro
- Content: MDX + Astro Content Collections
- Styling: Tailwind CSS + DaisyUI
- Interaktif (jika perlu): Vue Islands (hanya untuk grafik/kalkulator, bukan untuk layout)
- Backend: TIDAK ADA dulu untuk V1. Jangan buat API / CI4 / database dulu.
- Hosting: GitHub Pages
- TypeScript: Strict

## 3. STRUKTUR FOLDER (WAJIB)
src/
  content/
    esai/
      ekonomi/
      politik/
      sosial/
  components/
    ProgressBar.vue
    FootnoteHandler.astro
  layouts/
    BaseLayout.astro
    ArticleLayout.astro
  utils/
    readingTime.ts
  pages/
    index.astro
    esai/
      [...slug].astro

## 4. PRINSIP DESAIN (JANGAN DILANGGAR)
- Layout: 1 kolom tengah, max-width 680px - 720px (65-75 karakter per baris)
- Background: #FAF9F6 (putih tulang), bukan putih silau #FFFFFF
- Teks: #1A1A1A, bukan hitam pekat
- Font Judul: Fraunces / Playfair Display (Serif)
- Font Isi: Source Serif 4 / Lora (Serif)
- DILARANG: Sidebar, Card grid kayak portal berita, Banner iklan, Pop-up
- Progress Bar: 3px, di atas, warna hitam/marun, bukan neon
- Dark Mode: Wajib ada, tapi background-nya #121212, bukan #000000

## 5. STRUKTUR SETIAP ARTIKEL (WAJIB)
Setiap file .mdx harus punya frontmatter:
---
title: ""
description: ""
pubDate: ""
updatedDate: ""
category: "ekonomi" | "politik" | "sosial"
tags: []
author: ""
thesis: "1 kalimat tesis utama"
---

Isi artikel harus urut:
1.  Kotak Tesis: Tesis Utama | Bukti | Apa yang belum kita tahu
2.  Pendahuluan (konteks)
3.  Pembahasan (pakai sub-heading H2, H3)
4.  Footnote untuk semua klaim data
5.  Sumber & Bacaan Lanjutan
6.  Koreksi (jika ada update)

## 6. FITUR WAJIB
### A. Reading Time - BIKIN SENDIRI
- File: src/utils/readingTime.ts
- Rumus: ceil(jumlah_kata / 180) -> 180 wpm karena teks berat
- Hitung di build time (server), bukan di browser
- DILARANG pakai library `reading-time`

### B. Progress Bar - BIKIN SENDIRI
- File: src/components/ProgressBar.vue
- Logic: scroll listener, hitung (scrollTop / (scrollHeight - clientHeight)) * 100
- DILARANG pakai library `nprogress`

### C. Footnote Hover - PAKAI LIBRARY
- Gunakan `littlefoot.js` (prioritas 1) atau `tippy.js` (alternatif)
- DILARANG bikin tooltip sendiri dari nol
- Penulisan di MDX: `teks[^1]` dan di bawah `[^1]: sumber`
- Harus work di mobile (jadi klik, bukan hover)

## 7. ATURAN NGODING
- Jangan buat komponen yang tidak diminta.
- Jangan install library baru tanpa izin, kecuali yang sudah disebut di atas.
- Semua artikel harus lolos: `pnpm astro check` dan `pnpm build` tanpa error.
- Setiap kali selesai 1 fitur, jalankan `pnpm build` untuk verifikasi.
- Gunakan Bahasa Indonesia yang formal tapi mengalir untuk konten. Gunakan Bahasa Indonesia kasual untuk komentar kode jika perlu.
- Jika ada pilihan desain, pilih yang paling minimal & paling cepat (Lighthouse 95+).

## 8. WORKFLOW AGENT
Saat user minta fitur baru, ikuti urutan ini:
1.  Baca file SKILL.md ini dulu.
2.  Cek struktur folder yang ada.
3.  Jelaskan rencana dalam 3 bullet sebelum ngoding.
4.  Buat / edit file yang dibutuhkan.
5.  Jalankan `pnpm build` untuk cek.
6.  Jelaskan apa yang berubah, dan apa yang harus dilakukan user selanjutnya (misal: isi artikel).

## 9. YANG DILARANG
- Dilarang mengubah stack jadi Next.js / WordPress tanpa persetujuan user.
- Dilarang menambahkan backend / database / auth di V1.
- Dilarang membuat desain yang ramai / seperti portal berita.
- Dilarang menulis artikel fiktif tanpa sumber.
