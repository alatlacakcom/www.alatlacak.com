# AGENTS.md — Aturan Kerja Agent (hemat token)

Dibaca setiap sesi. Tujuan: hasil benar dengan token sesedikit mungkin. Patuhi urutan dan larangan di bawah.

## 1. Proyek
- Situs alatlacak.com: alat Cek HLR Lookup (status nomor, operator, info jaringan). BUKAN pelacak GPS.
- Stack (anggap benar, jangan dieksplorasi ulang): Astro + React (komponen interaktif `client:load`), TypeScript, deploy Vercel. Komponen utama: `HLRLookup`.
- Pekerjaan sekarang: 10 halaman SEO baru, daftar dan status ada di `docs/content-registry.md`.
- Hanya lokal. Jangan deploy, push, atau commit kecuali diminta.

## 2. Hemat token (prioritas tertinggi)
Membaca
1. Mulai dari `docs/content-registry.md`, bukan dari seluruh repo. Registry sudah memuat slug, title, H1, H2, dan batas topik. Itu cukup untuk menghindari konten duplikat. Jangan buka semua halaman lama.
2. Buka maksimal SATU halaman referensi (`/lacak-nomor`) untuk menyalin pola struktur.
3. Cari dengan grep/search dulu, lalu baca hanya rentang baris yang perlu. Jangan buka file besar utuh.
4. Jangan buka atau cari di: `node_modules/`, `dist/`, `.astro/`, `.vercel/`, lockfile, aset biner/gambar.
5. Jangan baca ulang file yang baru kamu tulis, kecuali ada error.

Menulis
6. Edit minimal (ganti bagian yang berubah), jangan tulis ulang seluruh file.
7. Satu permintaan = satu halaman. Jangan refactor, rename, rapikan format, atau "sekalian" memperbaiki hal lain.
8. Tanpa pass kedua/polish, tanpa varian alternatif, tanpa file tambahan (README, catatan, test) kecuali diminta.

Menjalankan perintah
9. `tsc`/build maksimal SEKALI, di akhir tugas. Jangan jalankan dev server, lint, atau test kecuali diminta.
10. Jika error: baca error pertama saja, perbaiki, ulangi satu kali. Masih gagal: berhenti dan laporkan. Jangan loop.
11. Jangan web search atau fetch kecuali diminta.

Berkomunikasi
12. Jangan tampilkan ulang isi file, diff panjang, atau narasi proses. Cukup format laporan di bagian 6.
13. Jika instruksi ambigu, ajukan SATU pertanyaan singkat sebelum mulai. Jangan menebak lalu mengulang.

## 3. Larangan
- Mengubah logika API atau komponen `HLRLookup`.
- Menambah dependency atau mengubah config (astro, tsconfig, vercel) tanpa izin.
- Menyentuh halaman lain, kecuali menambah internal link yang diminta.
- Menyalin teks dari halaman lain di situs ini atau dari situs pesaing.

## 4. Template halaman SEO
- Title maks. 60 karakter, meta description maks. 155 karakter, keduanya memuat keyword utama dan berbeda dari halaman lain.
- Satu H1, berbeda dari title.
- Urutan: Layout, Navbar, intro 2-3 kalimat yang langsung menjawab maksud pencarian, `<HLRLookup client:load />`, artikel, FAQ accordion, CTA + Footer (ikuti pola halaman referensi).
- Artikel 600-900 kata, 4-6 H2 spesifik untuk sudut halaman. Jangan memakai frasa keyword yang sama di hampir semua H2.
- FAQ 4-5 pertanyaan yang belum dipakai di halaman lain, plus JSON-LD FAQPage. Teks jawaban harus ada di HTML dan identik dengan JSON-LD.
- Canonical ke URL halaman sendiri, tambahkan ke `sitemap.xml` dan `llms.txt`.

## 5. Aturan isi dan link
- Jangan mengklaim lokasi GPS tepat atau real-time. HLR hanya menunjukkan status nomor, operator, dan info jaringan. Jelaskan batasan ini dengan jujur.
- Jangan menjanjikan pelacakan WhatsApp, rekening bank, atau perangkat tanpa izin pemiliknya.
- Hanya sebut data yang benar-benar dikembalikan komponen HLR. Jangan klaim "gratis" atau "tanpa instal" kecuali terbukti dari kode.
- Fakta yang tidak pasti (layanan pemerintah, prosedur, hukum): tulis hati-hati dan beri komentar `TODO-VERIFIKASI`. Jangan menyatakan sesuatu "pasti legal".
- Batas topik: topik halaman lain cukup disinggung 1-2 kalimat lalu ditautkan, jangan dibahas mendalam (lihat registry).
- Internal link: anchor berisi keyword hanya boleh mengarah ke halaman yang menargetkan keyword itu. Jika halamannya belum ada, pakai anchor natural ke `/#faq` ("pertanyaan umum seputar nomor").

## 6. Laporan akhir (maks. 15 baris, tanpa penjelasan lain)
Slug | Title | Meta | H1 | Daftar H2 | Pertanyaan FAQ | Internal link (anchor -> tujuan) | Jumlah kata | Daftar `TODO-VERIFIKASI` | Hasil tsc.

Lalu perbarui HANYA baris halaman itu di `docs/content-registry.md` (title, H1, H2, status).
