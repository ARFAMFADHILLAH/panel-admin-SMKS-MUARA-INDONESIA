# Panel Admin - SMKS Muara Indonesia

<p align="center">
  <img src="public/logo/logo-smks-muara-indonesia-removebg-preview.png" alt="Logo SMKS Muara Indonesia" width="120" />
</p>

<p align="center">
  <b>Panel Administrasi & Manajemen Konten Website Resmi SMKS Muara Indonesia Jakarta</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38BDF8?style=flat-square&logo=tailwind-css" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase" alt="Supabase" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
</p>

---

## 🎨 Identitas Desain & Warna
Sesuai dengan panduan desain (`docs/design.md`), antarmuka panel admin menggunakan palet warna korporat yang diambil langsung dari logo resmi SMKS Muara Indonesia:
- **Primary Navy (`#0B2545`)**: Wibawa & profesionalisme institusi.
- **Secondary Blue (`#134074`)**: Aksen elemen pendukung & navigasi.
- **Gold / Kuning Emas (`#EE9B00`)**: Aksen sorotan, hover interaktif, dan penanda status aktif.
- **Background Sidebar**: Putih bersih (`bg-white`) dengan teks abu-abu gelap (`text-slate-700`) dan hover kuning logo (`hover:text-amber-600`).

---

## 🚀 Fitur Utama Panel
1. **Ringkasan Statistik**: Monitoring data seluruh modul secara real-time.
2. **Profil & Visi Misi**: Pengelolaan informasi sekolah, sejarah, dan sambutan kepala sekolah.
3. **Dewan Guru & Staf**: Manajemen data pendidik dan tenaga kependidikan.
4. **Sarana & Prasarana**: Inventaris fasilitas sekolah.
5. **Kesiswaan & Prestasi**: Dokumentasi kegiatan siswa dan daftar prestasi.
6. **Berita & Agenda**: Publikasi informasi terkini dan kalender kegiatan sekolah.
7. **Galeri Dokumentasi**: Manajemen foto dan album kegiatan.
8. **Dokumen & Unduhan**: Pengelolaan file berkas publik dan unduhan resmi.
9. **Manajemen Testimoni**: Moderasi ulasan alumni dan orang tua siswa.
10. **Profil & Ganti Password**: Pengaturan keamanan akun admin (didukung autentikasi Supabase).

---

## 📂 Struktur Folder Proyek
```text
panel-admin-smk-muara-indonesia/
├── app/                      # Direktori App Router Next.js
│   ├── admin/
│   │   ├── dashboard/        # Halaman Utama Dashboard & Modul CRUD
│   │   ├── login/            # Halaman Autentikasi Admin
│   │   └── page.tsx          # Redirect Admin
│   ├── globals.css           # Konfigurasi style global & Tailwind
│   ├── layout.tsx            # Layout utama aplikasi
│   └── page.tsx              # Root redirect
├── docs/
│   ├── design.md             # Panduan desain & palet warna
│   ├── PROMPT_ADMIN_CRUD.md  # Dokumentasi prompt fungsional
│   └── TRANSFORM_TO_MYSQL.md # Dokumentasi migrasi database
├── public/
│   └── logo/
│       ├── logo-smks-muara-indonesia.jpeg
│       └── logo-smks-muara-indonesia-removebg-preview.png
├── tailwind.config.js        # Konfigurasi tema Tailwind CSS
└── package.json              # Daftar dependensi proyek
```

---

## ⚙️ Cara Menjalankan Proyek

1. **Clone repositori:**
   ```bash
   git clone <url-repository>
   cd "panel admin smk muara indonesia"
   ```

2. **Instalasi dependensi:**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment:**
   Buat file `.env.local` di root folder dan tambahkan kredensial Supabase Anda:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Menjalankan server pengembangan (development):**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

5. **Membangun untuk produksi (production build):**
   ```bash
   npm run build
   ```

---

## 📄 Copyright & Lisensi
© 2026 **SMKS Muara Indonesia**. Seluruh hak cipta dilindungi undang-undang.
Dilarang menyalin, mendistribusikan, atau menggunakan kode sumber ini tanpa izin tertulis dari pihak institusi SMKS Muara Indonesia.
