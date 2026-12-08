// Daftar halaman program SEO "Lacak Nomor" — dipakai navbar, llms.txt,
// llms-full.txt, dan rekomendasi di dalam komponen HLRLookup.
// `title`/`meta` hanya diisi untuk halaman yang sudah tayang; halaman tanpa
// meta dianggap belum rilis dan tidak masuk llms.txt/llms-full.txt/rekomendasi.
export interface ProgramPage {
  href: string;
  label: string;
  desc: string;
  title?: string;
  meta?: string;
}

export const programPages: ProgramPage[] = [
  {
    href: "/lacak-nomor",
    label: "Lacak Nomor",
    desc: "Cek lokasi & status nomor",
    title: "Lacak Nomor HP Online: Cek Lokasi & Status Nomor",
    meta: "Lacak lokasi nomor HP online: cek operator seluler, status aktif nomor, dan info jaringan. Masukkan nomor dan dapatkan hasilnya langsung di browser.",
  },
  {
    href: "/melacak-lokasi-nomor",
    label: "Melacak Lokasi Nomor",
    desc: "Melacak nomor tanpa install",
    title: "Alat Melacak Nomor HP: Tutorial Langkah demi Langkah",
    meta: "Cara melacak nomor HP dalam 4 langkah: masukkan nomor, jalankan cek, lalu baca hasilnya. Panduan praktis lengkap dengan contoh dan batasannya.",
  },
  {
    href: "/pelacak-nomor",
    label: "Pelacak Nomor",
    desc: "HLR vs GPS Tracker",
    title: "Tool Pelacak Lokasi Nomor: HLR, GPS, dan Tanpa Aplikasi",
    meta: "Pelacak nomor ada beberapa jenis. Bandingkan HLR lookup, GPS perangkat, aplikasi lokasi keluarga, dan Find My, plus aturan izin pemilik.",
  },
  {
    href: "/cek-posisi",
    label: "Cek Posisi",
    desc: "Cek posisi nomor & akurasi",
    title: "Jasa Cek Posisi Nomor: Data Hasil Cek Lokasi Lengkap",
    meta: "Bingung membaca hasil cek posisi nomor? Pahami arti operator, status, wilayah, dan titik peta, plus batas akurasinya agar tidak salah menyimpulkan.",
  },
  {
    href: "/lacak-wa-nomor",
    label: "Lacak WA Nomor",
    desc: "Cek nomor asing WhatsApp",
    title: "Lacak Nomor WA: Cek Nomor Asing di WhatsApp dengan Aman",
    meta: "Lacak WA nomor tidak bisa menampilkan lokasi. Pelajari cara mengecek nomor asing di WhatsApp, mengenali akun mencurigakan, dan menjaga privasi.",
  },
  {
    href: "/lacak-hp-hilang",
    label: "Lacak HP Hilang",
    desc: "Langkah darurat & Find My",
    title: "Lacak HP Hilang Lewat Nomor: Langkah Darurat yang Tepat",
    meta: "Lacak HP hilang lewat nomor tak bisa menampilkan lokasi. Ikuti urutan: telepon, Find My, kunci jarak jauh, blokir SIM, ganti password, lapor.",
  },
  {
    href: "/lacak-hp-hilang-imei",
    label: "Lacak HP Hilang via IMEI",
    desc: "Cek nomor IMEI",
    title: "Lacak HP Hilang Lewat Nomor atau IMEI: Cara dan Batasannya",
    meta: "Lacak HP hilang lewat nomor atau IMEI: pahami apa itu IMEI, cara mengeceknya, kapan melapor, dan mengapa IMEI tidak bisa dilacak sendiri.",
  },
  {
    href: "/lacak-lokasi-nomor-hlr",
    label: "Lokasi nomor HLR",
    desc: "Lacak HLR, MCC/MNC",
    title: "Tool Lacak Lokasi Nomor HLR: Apa Itu HLR dan Hasilnya",
    meta: "Lacak lokasi nomor HLR tidak menampilkan posisi GPS. Pahami cara kerja HLR, kode MCC/MNC, dan arti status aktif, roaming, atau porting.",
  },
  {
    href: "/lacak-nomor-penipu",
    label: "Lokasi Nomor Penipu",
    desc: "Lacak nomor penipu",
    title: "Alat Lacak Lokasi Nomor Penipu: Ciri, Cek, dan Cara Melapor",
    meta: "Lokasi nomor penipu tidak bisa dilacak lewat situs. Kenali pola penipuan OTP, hadiah, dan APK, cek nomornya, lalu simpan bukti sebelum melapor.",
  },
  {
    href: "/cek-nomor-tidak-dikenal",
    label: "Nomor Tidak Dikenal",
    desc: "Telepon & SMS asing",
    title: "Cek Lokasi Nomor Tidak Dikenal: Telepon & SMS Misterius",
    meta: "Cek lokasi nomor tidak dikenal tak bisa lewat GPS, tetapi operator dan status nomor bisa dicek. Kenali awalan +62 atau luar negeri, lalu blokir.",
  },
];

// Halaman program yang sudah tayang (punya title+meta).
export const liveProgramPages = programPages.filter((page) => page.meta);

export function programPageMeta(href: string) {
  const page = programPages.find((p) => p.href === href);
  return { title: page?.title ?? "", description: page?.meta ?? "" };
}

// Pool rekomendasi "Cek nomor lain": beranda + halaman program yang sudah tayang.
export const relatedPages = [
  { href: "/", label: "Beranda", desc: "Cek operator & status nomor" },
  ...liveProgramPages,
];
