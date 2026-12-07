# Content Registry — halaman SEO alatlacak.com

Agent membaca file ini sebagai PENGGANTI membuka semua halaman. Setelah mengerjakan satu halaman, perbarui hanya baris/bagian halaman itu.

## Rencana halaman

| # | Slug | Keyword utama | Sudut konten unik | Status |
|---|---|---|---|---|
| 1 | /lacak-nomor | lacak nomor | Halaman pilar: cara kerja HLR, arti status nomor, jenis nomor yang bisa dicek | Lokal, revisi berjalan |
| 2 | /melacak-lokasi-nomor | melacak nomor | Tutorial langkah demi langkah dengan contoh hasil | Sudah ada, cek isi sebelum diubah |
| 3 | /pelacak-nomor | pelacak nomor | Jenis pelacak (HLR, GPS, aplikasi) dan perbedaannya | Belum |
| 4 | /cek-posisi | cek posisi nomor | Arti tiap data hasil dan batas akurasinya | Sudah ada, cek isi sebelum diubah |
| 5 | /lacak-wa-nomor | lacak wa nomor | Mengecek nomor asing di WhatsApp, keamanan, batasan | Belum |
| 6 | /lacak-hp-hilang | lacak hp hilang lewat nomor | Langkah darurat: blokir SIM, lapor, Find My Device/Find My | Belum |
| 7 | /lacak-hp-hilang-imei | lacak hp hilang lewat nomor atau imei | Fokus IMEI: cek IMEI, blokir IMEI, lapor | Belum |
| 8 | /lacak-lokasi-nomor-hlr | lacak lokasi nomor hlr | Teknis: apa itu HLR, MCC/MNC, status aktif/tidak aktif/roaming | Belum |
| 9 | /lacak-nomor-penipu | lokasi nomor penipu | Ciri nomor penipu, cara cek, cara melapor | Belum |
| 10 | /cek-nomor-tidak-dikenal | cek lokasi nomor tidak dikenal | Telepon/SMS misterius: kenali, cek operator, blokir | Belum |

Tidak dikerjakan: "cek rekening penipu" (maksud pencarian soal rekening bank, tidak bisa dijawab alat HLR).

## Batas topik (jangan bahas mendalam, cukup tautkan)
- Penipu: hanya di #9. Nomor tidak dikenal: hanya di #10.
- HP hilang dan SIM: hanya di #6. IMEI: hanya di #7.
- WhatsApp: hanya di #5. Istilah teknis HLR (MCC/MNC): hanya di #8.
- Jenis pelacak dan perbandingan: hanya di #3.

## Pola internal link
- #1 (pilar) menautkan ke semua halaman lain dengan anchor bervariasi, dan semua halaman menautkan balik ke #1.
- Pasangan yang saling menaut: #6 dan #7, #9 dan #10, #2 dan #4, #5 dan #10.
- Anchor keyword hanya ke halaman target keyword itu. Jika halaman belum ada, pakai anchor natural ke `/#faq`.
- Setelah halaman target dibuat, ganti anchor `/#faq` yang relevan ke halaman tersebut.

## Hasil final per halaman (diisi agent setelah selesai)
Format: Title | H1 | H2 (daftar) | status TODO-VERIFIKASI.

### #1 /lacak-nomor
Title: Lacak Nomor HP Online: Cek Operator & Status Nomor | H1: Lacak Nomor HP: Cek Operator dan Status Nomor | H2: Kapan Perlu Cek Nomor HP? · Apa yang Ditampilkan Saat Cek Nomor? · Arti Status Aktif dan Tidak Aktif · Jenis Nomor yang Bisa Dicek · Batasan Cek Nomor: Bukan Pelacak GPS · Topik Terkait | Batas topik: #1 hanya ringkasan; detail arti data di #4; detail teknis status/roaming di #8

### #2 /melacak-lokasi-nomor
-

### #3 /pelacak-nomor
-

### #4 /cek-posisi
-

### #5 /lacak-wa-nomor
-

### #6 /lacak-hp-hilang
-

### #7 /lacak-hp-hilang-imei
-

### #8 /lacak-lokasi-nomor-hlr
-

### #9 /lacak-nomor-penipu
-

### #10 /cek-nomor-tidak-dikenal
-
