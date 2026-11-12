# DESIGN.md - Panel Admin SMKS Muara Indonesia

## 1. Visual Theme & Atmosphere
Desain panel admin memancarkan **profesionalisme institusi pendidikan modern**, menggabungkan ketegasan korporat dengan kehangatan khas identitas SMKS Muara Indonesia. Antarmuka bersih, rapi, dan responsif.

## 2. Color Palette (Logo-Based)
- **Background Utama (`#F8FAFC`):** Bersih, ramah mata, memastikan keterbacaan data yang optimal.
- **Background Sidebar / Elemen Utama (`bg-white` / Navy):** 
  - Sidebar: Putih bersih (`bg-white`), border kanan tipis (`border-slate-200`).
  - Elemen Korporat: Navy (`#0B2545`) dan Blue (`#134074`).
- **Acento Utama / Gold Logo (`#EE9B00` / `amber-500`/`amber-600`):** Digunakan untuk badge, sorotan teks hover di sidebar, indikator menu aktif, dan tombol aksi penting.
- **Warna Teks Utama:** `#334155` (Slate 700) / `#0F172A` (Slate 900) untuk kontras tinggi.

## 3. Sidebar & Navigasi
- **Latar Belakang:** Putih bersih (`bg-white`) dengan border kanan `border-slate-200`.
- **Item Menu (Default):** Teks abu-abu gelap (`text-slate-600`).
- **Item Menu (Hover):** Teks berubah menjadi warna kuning/gold logo (`hover:text-amber-600`) dengan latar belakang halus (`hover:bg-slate-50`).
- **Item Menu (Aktif):** Latar belakang abu-abu terang (`bg-slate-100`), teks hitam tegas (`text-slate-900 font-semibold`), dan dilengkapi garis indikator vertikal di sisi kiri berwarna Gold (`border-l-4 border-amber-500`).

## 4. Component Stylings & Cards
- **Kartu (Cards):** `border-radius: 12px`. Background putih bersih. Padding internal `20px`. Border halus: `1px solid #E2E8F0`. Shadow lembut.
- **Tabel:** Baris dengan `border-bottom: 1px solid #F1F5F9`. Hover baris mengubah latar menjadi `#F8FAFC`.
- **Tombol & Aksi (Buttons):** Desain rounded dengan transisi halus, menggunakan warna utama Navy atau Gold institusi.

## 5. Typography
- **Font Utama:** Inter / Sans-serif standar sistem.
- **Títulos / Heading:** Semi Bold, warna kontras tinggi (`text-slate-900`).
- **Cuerpo (Body):** Regular 14px untuk bodi, 12px untuk caption/label.

## 6. Do's and Don'ts
- ✅ **Do:** Gunakan warna Gold Logo (`#EE9B00` / `amber-600`) pada interaksi hover sidebar dan penanda aktif.
- ✅ **Do:** Pertahankan kerapian tata letak kartu dan tabel dengan padding konsisten.
- ❌ **Don't:** Menggunakan warna di luar palet resmi Navy, Gold, dan Netral institusi.
