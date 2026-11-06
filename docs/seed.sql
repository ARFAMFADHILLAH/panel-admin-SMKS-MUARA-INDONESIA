-- Seed data for SMKS Muara Indonesia Jakarta

-- 1. School Profile
insert into public.school_profiles (
    school_name,
    tagline,
    accreditation,
    address,
    phone,
    email,
    total_students,
    total_teachers,
    total_classrooms,
    total_laboratories,
    land_area,
    electrical_power,
    principal_name,
    principal_greeting,
    principal_message
) values (
    'SMKS Muara Indonesia Jakarta',
    'Wujudkan masa depan karier yang profesional dan berkarakter',
    'A',
    'Jl. Cipinang Muara 3 Kav PLN, Jatinegara, Jakarta Timur',
    '021-8500965',
    'muaraindonesia965@yahoo.co.id',
    318,
    16,
    21,
    2,
    '6.000 m²',
    '41.500 VA',
    'Drs. H. Ahmad Fauzi, M.Pd.',
    'Assalamu''alaikum warahmatullahi wabarakatuh.',
    'Selamat datang di SMKS Muara Indonesia Jakarta. Kami berkomitmen untuk mendidik generasi muda yang siap bekerja, berakhlak mulia, dan kompeten di bidangnya.'
);

-- 2. Teachers & Staff
insert into public.teachers_staff (name, title, category, photo, order_index) values
('Drs. H. Ahmad Fauzi, M.Pd.', 'Kepala Sekolah', 'Struktural', '/gallery/20103774-4.jpg', 1),
('Siti Rahmawati, S.Pd.', 'Wakakurikulum', 'Produktif', '/gallery/20103774-5.jpg', 2),
('Budi Santoso, S.E.', 'Guru Produktif Perkantoran', 'Produktif', '/gallery/20103774-6.jpg', 3),
('Dewi Lestari, S.Pd.', 'Staf Administrasi & Layanan', 'Normada', '/gallery/20103774-4.jpg', 4);

-- 3. Facilities
insert into public.facilities (name, description, capacity, image, order_index) values
('Ruang Kelas Teori & Praktik', 'Ruang kelas representatif ber-AC dengan fasilitas belajar modern dan nyaman.', '30 Siswa / Kelas', '/gallery/20103774-4.jpg', 1),
('Laboratorium Komputer & Perkantoran', 'Dilengkapi perangkat PC terbaru dan software simulasi perkantoran digital terkini.', '40 Unit Komputer', '/gallery/20103774-5.jpg', 2),
('Perpustakaan Sekolah', 'Koleksi buku lengkap, referensi akademik, dan ruang baca yang kondusif.', '50 Pengunjung', '/gallery/20103774-6.jpg', 3);

-- 4. Extracurriculars
insert into public.extracurriculars (name, description, schedule, icon_name, order_index) values
('Rohis / IPDA', 'Kajian keislaman dan pembiasaan akhlak di lingkungan sekolah.', 'Latihan rutin mingguan', 'BookOpen', 1),
('Pramuka', 'Pembentukan kedisiplinan, kemandirian, dan kepemimpinan siswa.', 'Latihan rutin mingguan', 'ShieldCheck', 2),
('PMR', 'Keterampilan pertolongan pertama dan kegiatan sosial kemasyarakatan.', 'Latihan rutin mingguan', 'HeartHandshake', 3),
('Pencak Silat', 'Pembinaan fisik, keberanian, dan sportivitas lewat seni bela diri.', '2x latihan per minggu', 'Users', 4),
('Futsal', 'Pembinaan teknik dan strategi bermain beregu untuk tim sekolah.', '2x latihan per minggu', 'Goal', 5),
('Basket', 'Latihan fisik, kerja sama tim, dan pengembangan mental yang sehat.', '2x latihan per minggu', 'Dumbbell', 6);

-- 5. Achievements
insert into public.achievements (title, category, year, description, image) values
('Juara 1 Lomba Ketrampilan Administrasi Perkantoran', 'Akademik', '2026', 'Prestasi membanggakan tingkat kota dalam keahlian tata kelola perkantoran.', '/gallery/20103774-4.jpg'),
('Juara 2 Kejuaraan Pencak Silat Antar Pelajar', 'Non-Akademik', '2025', 'Kejuaraan pencak silat tingkat Provinsi DKI Jakarta.', '/gallery/20103774-5.jpg'),
('Juara Harapan 1 Lomba Kompetensi Siswa (LKS)', 'Akademik', '2025', 'Kompetisi keterampilan siswa SMK tingkat wilayah Jakarta Timur.', '/gallery/20103774-6.jpg'),
('Juara 3 Kompetisi Futsal Pelajar se-Jakarta Timur', 'Non-Akademik', '2025', 'Turnamen futsal antar SMK se-Jakarta Timur.', '/gallery/20103774-4.jpg');

-- 6. Creative Space
insert into public.creative_space (title, author, description, image) values
('Inovasi Arsip Digital Perkantoran', 'Siswa Kelas XII MP', 'Sistem pengarsipan dokumen berbasis web yang dikembangkan sebagai proyek akhir.', '/gallery/20103774-4.jpg'),
('Pameran Kewirausahaan Siswa', 'Siswa Kelas XI MP', 'Pameran produk wirausaha mandiri hasil praktik mata pelajaran produktif.', '/gallery/20103774-5.jpg'),
('Buletin & Majalah Dinding Sekolah', 'Tim Jurnalistik Siswa', 'Kumpulan karya tulis, puisi, dan artikel opini kreatif karya siswa.', '/gallery/20103774-6.jpg');

-- 7. Posts
insert into public.posts (title, slug, category, excerpt, content, image, is_featured, published_at) values
('Pendaftaran PPDB Tahun Ajaran 2026/2027 Telah Dibuka', 'pendaftaran-ppdb-2026-2027', 'PPDB', 'Pendaftaran peserta didik baru telah dibuka untuk tahun ajaran 2026/2027. Kuota terbatas.', 'Pendaftaran peserta didik baru telah dibuka untuk tahun ajaran 2026/2027. Kuota terbatas dan dapat diisi lebih awal melalui pendaftaran online atau langsung ke sekolah.', '/gallery/20103774-4.jpg', true, now()),
('Siswa SMKS Muara Indonesia Raih Juara Lomba Keterampilan', 'siswa-raih-juara-lomba-keterampilan', 'Prestasi', 'Tim Manajemen Perkantoran meraih juara pada lomba keterampilan administrasi.', 'Tim Manajemen Perkantoran meraih juara pada lomba keterampilan administrasi perkantoran tingkat nasional.', '/gallery/20103774-5.jpg', false, now() - interval '2 days'),
('Workshop Teknologi Perkantoran Digital', 'workshop-teknologi-perkantoran-digital', 'Kegiatan', 'Praktisi perkantoran digital berbagi penggunaan tools terbaru.', 'Praktisi perkantoran digital berbagi penggunaan tools terbaru bagi siswa kelas XI.', '/gallery/20103774-6.jpg', false, now() - interval '5 days');

-- 8. Galleries
insert into public.galleries (title, category, image_url, order_index) values
('Suasana Kegiatan Belajar Mengajar', 'Akademik', '/gallery/20103774-4.jpg', 1),
('Praktik Laboratorium Komputer', 'Fasilitas', '/gallery/20103774-5.jpg', 2),
('Kegiatan Ekstrakurikuler Siswa', 'Kesiswaan', '/gallery/20103774-6.jpg', 3);

-- 9. Documents
insert into public.documents (title, file_size, file_url, download_count) values
('Brosur PPDB 2026/2027', '2.4 MB', '#', 120),
('Formulir Pendaftaran Siswa Baru', '1.1 MB', '#', 85),
('Kalender Akademik Tahun Ajaran 2026/2027', '1.8 MB', '#', 64),
('Panduan Tata Tertib Sekolah', '1.5 MB', '#', 42);
