## Main Keyword

- lacak nomor
- lacak wa nomor
- melacak nomor
- pelacak nomor
- cek posisi nomor
- lacak hp hilang lewat nomor
- lacak lokasi nomor hlr
- lokasi lokasi nomor penipu
- cek rekening penipu
- cek lokasi nomor tidak dikenal
- lacak hp hilang lewat nomor atau imei

## Program Halaman SEO (10 halaman)

Kumpulan landing page SEO untuk alatlacak.com. Semua memakai komponen `HLRLookup` yang sama, canonical sendiri, FAQ accordion + JSON-LD FAQPage, dan terdaftar di `sitemap.xml` serta `llms.txt`.

| #   | Slug                     | Keyword utama                         | Sudut konten unik                                                      | Status |
| --- | ------------------------ | ------------------------------------- | ---------------------------------------------------------------------- | ------ |
| 1   | /lacak-nomor             | lacak nomor                           | Halaman pilar: cek operator, status nomor, jenis nomor yang bisa dicek | Dibuat |
| 2   | /melacak-lokasi-nomor    | melacak nomor                         | Tutorial langkah demi langkah dengan contoh hasil                      | Dibuat |
| 3   | /pelacak-nomor           | pelacak nomor                         | Jenis pelacak (HLR, GPS, aplikasi) dan perbedaannya                    | Dibuat |
| 4   | /cek-posisi              | cek posisi nomor                      | Arti tiap data hasil dan batas akurasinya                              | Dibuat |
| 5   | /lacak-wa-nomor          | lacak wa nomor                        | Mengecek nomor asing di WhatsApp, keamanan, batasan                    | Dibuat |
| 6   | /lacak-hp-hilang         | lacak hp hilang lewat nomor           | Langkah darurat: Find My, blokir SIM, lapor                            | Dibuat |
| 7   | /lacak-hp-hilang-imei    | lacak hp hilang lewat nomor atau imei | Fokus IMEI: cek IMEI, blokir IMEI, lapor                               | Dibuat |
| 8   | /lacak-lokasi-nomor-hlr  | lacak lokasi nomor hlr                | Teknis: apa itu HLR, MCC/MNC, status aktif/tidak aktif/roaming         | Dibuat |
| 9   | /lacak-nomor-penipu      | lokasi nomor penipu                   | Ciri nomor penipu, cara cek, cara melapor                              | Dibuat |
| 10  | /cek-nomor-tidak-dikenal | cek lokasi nomor tidak dikenal        | Telepon/SMS misterius: kenali, cek operator, blokir                    | Dibuat |

### Batas topik (jangan bahas mendalam, cukup tautkan)

- Penipu: hanya di #9. Nomor tidak dikenal: hanya di #10.
- HP hilang dan SIM: hanya di #6. IMEI: hanya di #7.
- WhatsApp: hanya di #5. Istilah teknis HLR (MCC/MNC): hanya di #8.
- Jenis pelacak dan perbandingan: hanya di #3.

### Pola internal link

- #1 (pilar) menautkan ke semua halaman lain dengan anchor bervariasi, dan semua halaman menautkan balik ke #1.
- Pasangan yang saling menaut: #6 dan #7, #9 dan #10, #2 dan #4, #5 dan #10.
- Anchor keyword hanya ke halaman target keyword itu. Jika halaman belum ada, pakai anchor natural ke `/#faq`.
- Setelah halaman target dibuat, ganti anchor `/#faq` yang relevan ke halaman tersebut.

## Hasil audit

### File tidak digunakan

**File benar-benar mati:**

- `src/lib/i18n.ts` — tidak ada satupun import (locale handling ternyata tidak dipakai).
- `src/components/navbar/index.ts` — barrel file, tidak ada yang import (Navbar selalu di-import langsung via `@/components/navbar/navbar`).
- `src/hooks/use-mobile.tsx` — hanya dipakai `ui/sidebar.tsx` yang sendiri tidak terpakai.

`src/components/ui/*` — shadcn boilerplate yang tidak pernah di-import (yang benar-benar dipakai hanya: `avatar`, `badge`, `button`, `input`, `marquee`, `navigation-menu`, `sheet`, `animated-grid-pattern`):

accordion, alert, alert-dialog, aspect-ratio, calendar, card, carousel,
chart, checkbox, collapsible, command, context-menu, dialog, drawer,
dropdown-menu, form, hover-card, input-otp, label, menubar, pagination,
popover, progress, radio-group, resizable, scroll-area, select, separator,
sidebar, skeleton, slider, sonner, switch, table, tabs, textarea,
toggle, toggle-group, tooltip

Catatan: seluruh file di atas sudah dihapus dari repo (masih bisa dikembalikan lewat git history atau `npx shadcn@latest add <nama>` untuk komponen ui).
