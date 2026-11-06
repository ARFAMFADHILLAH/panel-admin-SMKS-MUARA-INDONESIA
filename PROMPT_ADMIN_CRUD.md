# Prompt Admin Panel CRUD untuk SMKS Muara Indonesia Jakarta

## Konteks
Website Company Profile SMKS Muara Indonesia Jakarta menggunakan Next.js 14 + Supabase (PostgreSQL) sebagai backend. Database sudah memiliki 11 tabel dengan RLS policies. Data real sudah di-seed via `seed.sql`.

## Stack Teknis
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Auth**: Supabase Auth (Email/Password)
- **File Upload**: Supabase Storage Buckets
- **Icons**: Lucide React

---

## Struktur Admin Routes

```
/admin                    -> Redirect ke /admin/dashboard
/admin/login              -> Login page (Supabase Auth)
/admin/dashboard          -> Overview statistik
/admin/profil             -> CRUD School Profile (Identitas, Sejarah, Visi Misi, Statistik, Kepala Sekolah)
/admin/guru-staf          -> CRUD Teachers & Staff
/admin/fasilitas          -> CRUD Facilities
/admin/ekstrakurikuler    -> CRUD Extracurriculars
/admin/prestasi           -> CRUD Achievements
/admin/ruang-kreatif      -> CRUD Creative Space
/admin/berita             -> CRUD Posts/News
/admin/agenda             -> CRUD Agendas
/admin/galeri             -> CRUD Galleries
/admin/dokumen            -> CRUD Documents
/admin/testimoni          -> CRUD Testimonials
```

---

## Supabase Storage Buckets (Perlu Dibuat Manual)

| Bucket Name | Public | Deskripsi |
|-------------|--------|-----------|
| `school-images` | Yes | Foto sekolah, guru, fasilitas, galeri |
| `documents` | Yes | File PDF dokumen unduhan |

**Policy Storage**: Public read, Authenticated insert/update/delete.

---

## Database Schema Reference (11 Tabel)

```sql
-- 1. school_profiles (single row)
school_name, tagline, accreditation, address, phone, email,
total_students, total_teachers, total_classrooms, total_laboratories,
total_study_groups, land_area, electrical_power,
history, vision, mission, curriculum_description,
principal_name, principal_greeting, principal_message, principal_photo,
principal_facts (JSONB)

-- 2. teachers_staff
name, title, category, photo, description, order_index

-- 3. facilities
name, description, image, capacity, order_index

-- 4. extracurriculars
name, description, schedule, icon_name, image, order_index

-- 5. achievements
title, category, year, description, image

-- 6. creative_space
title, author, category, description, image

-- 7. posts
title, slug (unique), category, excerpt, content, image, is_featured, published_at

-- 8. agendas
title, date, time, location, description, order_index

-- 9. galleries
title, category, image_url, order_index

-- 10. documents
title, file_size, file_url, download_count

-- 11. testimonials
name, role, content, photo, rating (1-5), is_featured
```

---

## Komponen UI yang Diperlukan

### 1. Layout Admin (`/admin/layout.tsx`)
- Sidebar navigation (collapsible)
- Header dengan user avatar + logout
- Mobile responsive drawer

### 2. Form Components (Reusable)
- `Input`, `Textarea`, `Select`, `FileUpload`, `ImageUpload`, `RichTextEditor` (TipTap/Slate), `JSONEditor` (untuk principal_facts), `Switch`, `DatePicker`, `IconPicker`

### 3. Table/DataGrid
- Kolom sortable, searchable, pagination
- Action buttons: Edit, Delete, Toggle Featured

### 4. Modal/Dialog
- Confirm delete
- Create/Edit form

---

## Implementasi Per Fitur

### A. Profil Sekolah (`/admin/profil`)
**Single Record** (UPSERT)
- Tab 1: Identitas & Statistik
- Tab 2: Sejarah & Visi Misi (Rich Text)
- Tab 3: Kepala Sekolah (Photo + JSON facts)

### B. Guru & Staf (`/admin/guru-staf`)
- Category: `Struktural`, `Produktif`, `Normada`
- Upload foto → Supabase Storage `school-images`
- Drag-drop reorder (update `order_index`)

### C. Fasilitas (`/admin/fasilitas`)
- Upload foto
- Capacity text
- Drag-drop reorder

### D. Ekstrakurikuler (`/admin/ekstrakurikuler`)
- Icon picker (Lucide icons: BookOpen, ShieldCheck, HeartHandshake, Users, Goal, Dumbbell, Palette, Music)
- Schedule text
- Drag-drop reorder

### E. Prestasi (`/admin/prestasi`)
- Category: `Akademik`, `Non-Akademik`
- Year (string)
- Image upload

### F. Ruang Kreatif (`/admin/ruang-kreatif`)
- Category: `Proyek Siswa`, `Kreativitas`, `Jurnalistik`
- Author text
- Image upload

### G. Berita & Informasi (`/admin/berita`)
- Category: `PPDB`, `Kegiatan`, `Prestasi`, `Informasi`
- Slug auto-generate dari title (unique)
- Rich Text Editor untuk content
- Featured toggle
- Published date picker
- Image upload (hero image)

### H. Agenda (`/admin/agenda`)
- Date (string format: "15 - 20 November 2026")
- Time (string: "07.30 - 13.00 WIB")
- Location
- Description (optional)
- Drag-drop reorder

### I. Galeri (`/admin/galeri`)
- Multiple image upload
- Category: `Kegiatan Belajar`, `Aktivitas Siswa`, `Lingkungan Sekolah`, `Fasilitas`
- Drag-drop reorder
- Grid preview

### J. Dokumen (`/admin/dokumen`)
- File upload (PDF only) → Supabase Storage `documents`
- Auto-calculate file_size
- Download count display

### K. Testimoni (`/admin/testimoni`)
- Rating 1-5 stars
- Featured toggle
- Photo upload (optional)

---

## Supabase Client Setup (lib/supabase-admin.ts)

```typescript
import { createClient } from '@supabase/supabase-js';

export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!, // Service role untuk bypass RLS
  { auth: { autoRefreshToken: false, persistSession: false } }
);
```

---

## Server Actions Pattern (app/admin/actions.ts)

```typescript
'use server';

import { supabaseAdmin } from '@/lib/supabase-admin';
import { revalidatePath } from 'next/cache';

// Generic CRUD
export async function createRecord(table: string, data: any) {
  const { data: result, error } = await supabaseAdmin.from(table).insert(data).select().single();
  if (error) throw error;
  revalidatePath('/admin/' + table);
  return result;
}

export async function updateRecord(table: string, id: string, data: any) {
  const { data: result, error } = await supabaseAdmin.from(table).update(data).eq('id', id).select().single();
  if (error) throw error;
  revalidatePath('/admin/' + table);
  return result;
}

export async function deleteRecord(table: string, id: string) {
  const { error } = await supabaseAdmin.from(table).delete().eq('id', id);
  if (error) throw error;
  revalidatePath('/admin/' + table);
}

// Upload file
export async function uploadFile(bucket: string, path: string, file: File) {
  const { data, error } = await supabaseAdmin.storage.from(bucket).upload(path, file, { upsert: true });
  if (error) throw error;
  const { data: urlData } = supabaseAdmin.storage.from(bucket).getPublicUrl(path);
  return urlData.publicUrl;
}
```

---

## Auth Protection (middleware.ts)

```typescript
import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';

export async function middleware(request: NextRequest) {
  const supabase = createServerClient(/* ... */);
  const { data: { session } } = await supabase.auth.getSession();

  if (!session && request.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  return NextResponse.next();
}
```

---

## Login Page (/admin/login)
- Email/Password form
- Supabase `signInWithPassword`
- Redirect ke `/admin/dashboard` on success
- Error handling (invalid credentials, email not confirmed)

---

## Dashboard Overview (/admin/dashboard)
Stat cards:
- Total Siswa, Guru, Kelas (dari school_profiles)
- Total Berita, Agenda, Dokumen, Galeri, Testimoni (count dari tabel)
- Quick actions: Tambah Berita, Tambah Agenda, Upload Galeri

---

## Validasi & UX
- Client-side: React Hook Form + Zod
- Server-side: Validasi di Server Actions
- Toast notifications (sonner)
- Loading states pada button
- Optimistic UI updates
- Image preview sebelum upload

---

## Deployment Checklist
1. Set env vars di Vercel/hosting:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
2. Jalankan `schema.sql` di Supabase SQL Editor
3. Jalankan `seed.sql` di Supabase SQL Editor
4. Buat 2 Storage Buckets: `school-images`, `documents` (public)
5. Set Storage Policies: Public read, Authenticated write
6. Enable Email Auth di Supabase Auth providers
7. Buat admin user pertama via Supabase Dashboard → Authentication → Users

---

## File Structure Target

```
src/
├── app/
│   ├── admin/
│   │   ├── layout.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── profil/
│   │   │   └── page.tsx
│   │   ├── guru-staf/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── edit/page.tsx
│   │   ├── fasilitas/
│   │   ├── ekstrakurikuler/
│   │   ├── prestasi/
│   │   ├── ruang-kreatif/
│   │   ├── berita/
│   │   ├── agenda/
│   │   ├── galeri/
│   │   ├── dokumen/
│   │   └── testimoni/
│   └── api/
│       └── revalidate/
├── components/
│   ├── admin/
│   │   ├── AdminLayout.tsx
│   │   ├── AdminSidebar.tsx
│   │   ├── DataTable.tsx
│   │   ├── FormModal.tsx
│   │   ├── ImageUpload.tsx
│   │   ├── FileUpload.tsx
│   │   ├── RichTextEditor.tsx
│   │   ├── JSONEditor.tsx
│   │   ├── IconPicker.tsx
│   │   └── ConfirmDialog.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── Toast.tsx
│       └── ...
├── lib/
│   ├── supabase.ts
│   ├── supabase-admin.ts
│   ├── db.ts
│   ├── actions.ts
│   └── utils.ts
└── hooks/
    └── useAdminAuth.ts
```

---

## Catatan Penting

1. **Service Role Key**: Hanya digunakan di Server Actions (backend), JANGAN di client-side
2. **Revalidate Path**: Selalu panggil `revalidatePath` setelah mutasi data
3. **Image Optimization**: Next.js Image component dengan `loader` custom untuk Supabase Storage
4. **Slug Uniqueness**: Auto-generate + append timestamp jika duplikat
5. **Order Index**: Gunakan drag-drop library (dnd-kit) untuk reorder, update batch via Server Action
6. **File Size Limit**: Set max 10MB untuk images, 20MB untuk documents
7. **Allowed MIME**: Images (jpg, png, webp), Documents (pdf only)