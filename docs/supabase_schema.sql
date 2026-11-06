-- Skema Tabel & Seed Data Supabase untuk SMKS Muara Indonesia Jakarta

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Drop existing tables if needed or create safely
create table if not exists public.school_profiles (
    id uuid default uuid_generate_v4() primary key,
    school_name text not null default 'SMKS Muara Indonesia Jakarta',
    tagline text,
    accreditation text default 'A',
    address text,
    phone text,
    email text,
    total_students int default 0,
    total_teachers int default 0,
    total_classrooms int default 21,
    total_laboratories int default 2,
    land_area text default '6.000 m²',
    electrical_power text default '41.500 VA',
    principal_name text,
    principal_greeting text,
    principal_message text,
    principal_photo text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.teachers_staff (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    title text not null,
    category text not null,
    photo text,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.facilities (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    description text,
    image text,
    capacity text,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.extracurriculars (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    description text,
    schedule text,
    icon_name text,
    image text,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.achievements (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    category text,
    year text not null,
    description text,
    image text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.creative_space (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    author text,
    description text,
    image text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.posts (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    slug text unique not null,
    category text not null,
    excerpt text,
    content text,
    image text,
    is_featured boolean default false,
    published_at timestamp with time zone default timezone('utc'::text, now()) not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.galleries (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    category text,
    image_url text not null,
    order_index int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create table if not exists public.documents (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    file_size text,
    file_url text not null,
    download_count int default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- SEED DATA
insert into public.school_profiles (
    school_name, tagline, accreditation, address, phone, email,
    total_students, total_teachers, total_classrooms, total_laboratories,
    land_area, electrical_power, principal_name, principal_greeting, principal_message
) values (
    'SMKS Muara Indonesia Jakarta',
    'Wujudkan masa depan karier yang profesional dan berkarakter',
    'A',
    'Jl. Cipinang Muara 3 Kav PLN, Jatinegara, Jakarta Timur',
    '021-8500965',
    'muaraindonesia965@yahoo.co.id',
    318, 16, 21, 2, '6.000 m²', '41.500 VA',
    'Drs. H. Ahmad Fauzi, M.Pd.',
    'Assalamu''alaikum warahmatullahi wabarakatuh.',
    'Selamat datang di SMKS Muara Indonesia Jakarta. Kami berkomitmen untuk mendidik generasi muda yang siap bekerja, berakhlak mulia, dan kompeten di bidangnya.'
) on conflict do nothing;

insert into public.teachers_staff (name, title, category, photo, order_index) values
('Drs. H. Ahmad Fauzi, M.Pd.', 'Kepala Sekolah', 'Struktural', '/gallery/20103774-4.jpg', 1),
('Siti Rahmawati, S.Pd.', 'Wakakurikulum', 'Produktif', '/gallery/20103774-5.jpg', 2),
('Budi Santoso, S.E.', 'Guru Produktif Perkantoran', 'Produktif', '/gallery/20103774-6.jpg', 3),
('Dewi Lestari, S.Pd.', 'Staf Administrasi & Layanan', 'Normada', '/gallery/20103774-4.jpg', 4)
on conflict do nothing;

insert into public.facilities (name, description, capacity, image, order_index) values
('Ruang Kelas Teori & Praktik', 'Ruang kelas representatif ber-AC dengan fasilitas belajar modern dan nyaman.', '30 Siswa / Kelas', '/gallery/20103774-4.jpg', 1),
('Laboratorium Komputer & Perkantoran', 'Dilengkapi perangkat PC terbaru dan software simulasi perkantoran digital terkini.', '40 Unit Komputer', '/gallery/20103774-5.jpg', 2),
('Perpustakaan Sekolah', 'Koleksi buku lengkap, referensi akademik, dan ruang baca yang kondusif.', '50 Pengunjung', '/gallery/20103774-6.jpg', 3)
on conflict do nothing;

insert into public.extracurriculars (name, description, schedule, icon_name, order_index) values
('Rohis / IPDA', 'Kajian keislaman dan pembiasaan akhlak di lingkungan sekolah.', 'Latihan rutin mingguan', 'BookOpen', 1),
('Pramuka', 'Pembentukan kedisiplinan, kemandirian, dan kepemimpinan siswa.', 'Latihan rutin mingguan', 'ShieldCheck', 2),
('PMR', 'Keterampilan pertolongan pertama dan kegiatan sosial kemasyarakatan.', 'Latihan rutin mingguan', 'HeartHandshake', 3)
on conflict do nothing;

insert into public.achievements (title, category, year, description, image) values
('Juara 1 Lomba Ketrampilan Administrasi Perkantoran', 'Akademik', '2026', 'Prestasi membanggakan tingkat kota dalam keahlian tata kelola perkantoran.', '/gallery/20103774-4.jpg'),
('Juara 2 Kejuaraan Pencak Silat Antar Pelajar', 'Non-Akademik', '2025', 'Kejuaraan pencak silat tingkat Provinsi DKI Jakarta.', '/gallery/20103774-5.jpg')
on conflict do nothing;

insert into public.creative_space (title, author, description, image) values
('Inovasi Arsip Digital Perkantoran', 'Siswa Kelas XII MP', 'Sistem pengarsipan dokumen berbasis web yang dikembangkan sebagai proyek akhir.', '/gallery/20103774-4.jpg'),
('Pameran Kewirausahaan Siswa', 'Siswa Kelas XI MP', 'Pameran produk wirausaha mandiri hasil praktik mata pelajaran produktif.', '/gallery/20103774-5.jpg')
on conflict do nothing;

insert into public.posts (title, slug, category, excerpt, content, image, is_featured, published_at) values
('Pendaftaran PPDB Tahun Ajaran 2026/2027 Telah Dibuka', 'pendaftaran-ppdb-2026-2027', 'PPDB', 'Pendaftaran peserta didik baru telah dibuka untuk tahun ajaran 2026/2027. Kuota terbatas.', 'Pendaftaran peserta didik baru telah dibuka untuk tahun ajaran 2026/2027. Kuota terbatas dan dapat diisi lebih awal melalui pendaftaran online atau langsung ke sekolah.', '/gallery/20103774-4.jpg', true, now()),
('Siswa SMKS Muara Indonesia Raih Juara Lomba Keterampilan', 'siswa-raih-juara-lomba-keterampilan', 'Prestasi', 'Tim Manajemen Perkantoran meraih juara pada lomba keterampilan administrasi.', 'Tim Manajemen Perkantoran meraih juara pada lomba keterampilan administrasi perkantoran tingkat nasional.', '/gallery/20103774-5.jpg', false, now())
on conflict do nothing;

insert into public.galleries (title, category, image_url, order_index) values
('Suasana Kegiatan Belajar Mengajar', 'Akademik', '/gallery/20103774-4.jpg', 1),
('Praktik Laboratorium Komputer', 'Fasilitas', '/gallery/20103774-5.jpg', 2)
on conflict do nothing;

insert into public.documents (title, file_size, file_url, download_count) values
('Brosur PPDB 2026/2027', '2.4 MB', '#', 120),
('Formulir Pendaftaran Siswa Baru', '1.1 MB', '#', 85)
on conflict do nothing;
