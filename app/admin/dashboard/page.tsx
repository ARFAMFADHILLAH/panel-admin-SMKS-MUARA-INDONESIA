'use client'

import { useState, useEffect } from 'react'
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Building2, 
  Award, 
  BookOpen, 
  Image as ImageIcon, 
  FolderDown, 
  LogOut, 
  Menu, 
  X,
  Plus,
  Trash2,
  Edit,
  Save,
  Loader2,
  AlertCircle,
  Upload,
  CheckCircle2,
  Eye,
  Search,
  Filter,
  UserCog,
  Lock,
  Key,
  Star
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { supabase } from '../../../lib/supabase'

const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('show-toast', { detail: { message, type } }))
  }
}

export default function DashboardPage() {
  const [activeMenu, setActiveMenu] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [adminName, setAdminName] = useState('Admin')
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [currentDateTime, setCurrentDateTime] = useState({ greeting: '', dayDate: '', time: '' })
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const router = useRouter()

  useEffect(() => {
    const handleShowToast = (e: any) => {
      if (e.detail) {
        setToast(e.detail)
        setTimeout(() => setToast(null), 3500)
      }
    }
    window.addEventListener('show-toast', handleShowToast)
    return () => window.removeEventListener('show-toast', handleShowToast)
  }, [])

  useEffect(() => {
    const handleAvatarUpdate = (e: any) => {
      if (e.detail) {
        setAvatarUrl(e.detail)
      }
    }
    window.addEventListener('avatar-updated', handleAvatarUpdate)
    return () => window.removeEventListener('avatar-updated', handleAvatarUpdate)
  }, [])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        const email = data.user.email || ''
        const namePart = email.split('@')[0]
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1)
        setAdminName(formattedName)
        const avatar = data.user.user_metadata?.avatar_url
        if (avatar) setAvatarUrl(avatar)
      }
    })
  }, [])

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const hours = now.getHours()
      let greeting = 'Selamat Malam'
      if (hours >= 4 && hours < 11) greeting = 'Selamat Pagi'
      else if (hours >= 11 && hours < 15) greeting = 'Selamat Siang'
      else if (hours >= 15 && hours < 18) greeting = 'Selamat Sore'

      const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
      const dayDate = now.toLocaleDateString('id-ID', options)
      const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })

      setCurrentDateTime({ greeting, dayDate, time })
    }

    updateDateTime()
    const timer = setInterval(updateDateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        const email = data.user.email || ''
        const namePart = email.split('@')[0]
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1)
        setAdminName(formattedName)
      }
    })
  }, [])

  const menuItems = [
    { id: 'dashboard', label: 'Ringkasan Statistik', icon: LayoutDashboard },
    { id: 'profiles', label: 'Profil & Visi Misi', icon: FileText },
    { id: 'teachers', label: 'Dewan Guru & Staf', icon: Users },
    { id: 'facilities', label: 'Sarana & Prasarana', icon: Building2 },
    { id: 'kesiswaan', label: 'Kesiswaan & Prestasi', icon: Award },
    { id: 'posts', label: 'Berita & Agenda', icon: BookOpen },
    { id: 'galleries', label: 'Galeri Dokumentasi', icon: ImageIcon },
    { id: 'documents', label: 'Dokumen & Unduhan', icon: FolderDown },
    { id: 'testimonials', label: 'Manajemen Testimoni', icon: Star },
    { id: 'account', label: 'Profil & Ganti Password', icon: UserCog },
  ]

  const handleLogout = async () => {
    await supabase.auth.signOut()
    showToast('Berhasil keluar dari sistem', 'info')
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans text-slate-800">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-xs font-semibold text-white animate-bounce bg-slate-900 border border-slate-700">
          {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-amber-500" />}
          {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-500" />}
          {toast.type === 'info' && <AlertCircle className="w-5 h-5 text-sky-500" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Sidebar Korporat */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white text-slate-700 transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 border-r border-slate-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-20 items-center justify-between px-6 bg-white border-b border-slate-200">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo/logo-smks-muara-indonesia-removebg-preview.png" 
              alt="Logo" 
              width={38} 
              height={38}
              className="object-contain"
            />
            <div>
              <span className="font-bold text-xs tracking-wider text-slate-900 block leading-tight">SMKS MUARA</span>
              <span className="text-[10px] text-amber-600 font-semibold tracking-widest uppercase">INDONESIA</span>
            </div>
          </div>
          <button className="md:hidden text-slate-400 hover:text-slate-700" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-5rem)]">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => { setActiveMenu(item.id); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium transition-all ${activeMenu === item.id ? 'bg-slate-100 text-slate-900 font-semibold border-l-4 border-amber-500 shadow-2xs' : 'text-slate-600 hover:bg-slate-50 hover:text-amber-600'}`}
              >
                <Icon className={`w-4 h-4 ${activeMenu === item.id ? 'text-amber-600' : 'text-slate-400 group-hover:text-amber-600'}`} />
                {item.label}
              </button>
            )
          })}
          <div className="pt-6 mt-6 border-t border-slate-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Keluar Sistem
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200/80 flex items-center justify-between px-8 shadow-xs">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-600 hover:text-slate-900" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>{currentDateTime.greeting}, <span className="text-amber-600 font-extrabold">{adminName}</span>! 👋</span>
              </h1>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                {currentDateTime.dayDate} — <span className="font-mono text-slate-700 font-semibold">{currentDateTime.time} WIB</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-1.5 rounded-lg border border-slate-200">
            <div className="relative w-7 h-7 rounded-full overflow-hidden bg-navy-900 flex items-center justify-center">
              {avatarUrl ? (
                <Image
                  src={avatarUrl}
                  alt={`${adminName} avatar`}
                  width={28}
                  height={28}
                  className="rounded-full object-cover"
                />
              ) : (
                <span className="text-gold-500 font-bold text-[10px]">{adminName.substring(0, 2).toUpperCase()}</span>
              )}
            </div>
            <div className="hidden sm:block text-left">
              <span className="text-xs font-bold text-slate-800 block leading-tight">{adminName}</span>
              <span className="text-[10px] text-emerald-600 font-medium block">Online</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          {activeMenu === 'dashboard' && <DashboardOverview />}
          {activeMenu === 'profiles' && <CrudProfiles />}
          {activeMenu === 'teachers' && <CrudTeachers />}
          {activeMenu === 'facilities' && <CrudFacilities />}
          {activeMenu === 'kesiswaan' && <CrudKesiswaan />}
          {activeMenu === 'posts' && <CrudPosts />}
          {activeMenu === 'galleries' && <CrudGalleries />}
          {activeMenu === 'documents' && <CrudDocuments />}
          {activeMenu === 'testimonials' && <CrudTestimonials />}
          {activeMenu === 'account' && <AdminAccountSettings />}
        </main>
      </div>
    </div>
  )
}

async function fetchStats() {
  const [profiles, teachers, facilities, posts, docs] = await Promise.all([
    supabase.from('school_profiles').select('id', { count: 'exact', head: true }),
    supabase.from('teachers_staff').select('id', { count: 'exact', head: true }),
    supabase.from('facilities').select('id', { count: 'exact', head: true }),
    supabase.from('posts').select('id', { count: 'exact', head: true }),
    supabase.from('documents').select('id', { count: 'exact', head: true }),
  ])
  return {
    profiles: profiles.count || 0,
    teachers: teachers.count || 0,
    facilities: facilities.count || 0,
    posts: posts.count || 0,
    docs: docs.count || 0,
  }
}

function DashboardOverview() {
  const [stats, setStats] = useState({ profiles: 0, teachers: 0, facilities: 0, posts: 0, docs: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats().then(data => { setStats(data); setLoading(false) })
  }, [])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { title: 'Profil Sekolah', count: stats.profiles, icon: FileText },
          { title: 'Dewan Guru & Staf', count: stats.teachers, icon: Users },
          { title: 'Sarana Fasilitas', count: stats.facilities, icon: Building2 },
          { title: 'Berita & Agenda', count: stats.posts, icon: BookOpen },
          { title: 'Dokumen Unduhan', count: stats.docs, icon: FolderDown },
        ].map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} className="bg-white rounded-xl p-5 border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">{stat.title}</span>
                <div className="p-2 rounded-lg bg-slate-100 text-slate-700">
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {loading ? <Loader2 className="w-5 h-5 animate-spin text-slate-400" /> : stat.count}
              </p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs">
          <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wide">Ringkasan Sistem</h3>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Panel manajemen terpusat SMKS Muara Indonesia Jakarta. Seluruh perubahan data pada menu di samping akan langsung memperbarui konten website publik secara real-time.
          </p>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-200/60 w-fit">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Koneksi Database & Storage Normal
          </div>
        </div>

        <div className="bg-navy-900 text-white rounded-xl p-6 border border-navy-700 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-500 block mb-1">Institusi</span>
            <h4 className="text-sm font-bold mb-2">SMKS Muara Indonesia Jakarta</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Jl. Cipinang Muara 3 Kav PLN, Jatinegara, Jakarta Timur.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-navy-700 text-[10px] text-slate-400">
            Admin Panel v2.0 • Standar Korporat
          </div>
        </div>
      </div>
    </div>
  )
}

function AdminAccountSettings() {
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarUploading, setAvatarUploading] = useState(false)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user?.email) setEmail(data.user.email)
      const avatar = data?.user?.user_metadata?.avatar_url
      if (avatar) setAvatarUrl(avatar)
    })
  }, [])

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      showToast('File harus berupa gambar', 'error')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Ukuran file maksimal 2MB', 'error')
      return
    }

    setAvatarFile(file)
    setAvatarUrl(URL.createObjectURL(file))
  }

  const handleSaveAvatar = async () => {
    if (!avatarFile) return

    setAvatarUploading(true)
    try {
      const fileExt = avatarFile.name.split('.').pop()
      const fileName = `avatar-${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
      const filePath = `avatars/${fileName}`

      const { error: uploadError } = await supabase.storage.from('school-assets').upload(filePath, avatarFile, {
        upsert: true,
        contentType: avatarFile.type
      })

      if (uploadError) {
        throw uploadError
      }

      const { data } = supabase.storage.from('school-assets').getPublicUrl(filePath)
      const publicUrl = data.publicUrl

      const { error: updateError } = await supabase.auth.updateUser({
        data: { avatar_url: publicUrl }
      })

      if (updateError) {
        throw updateError
      }

      window.dispatchEvent(new CustomEvent('avatar-updated', { detail: publicUrl }))
      showToast('Foto profil berhasil diperbarui', 'success')
    } catch (err: any) {
      showToast('Gagal mengunggah foto: ' + err.message, 'error')
      if (avatarUrl && !avatarUrl.startsWith('blob:')) {
        setAvatarUrl(avatarUrl)
      } else {
        setAvatarUrl(null)
      }
    } finally {
      setAvatarUploading(false)
      setAvatarFile(null)
    }
  }

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    if (newPassword !== confirmPassword) {
      setError('Konfirmasi password baru tidak cocok.')
      setLoading(false)
      return
    }

    if (newPassword.length < 6) {
      setError('Password minimal harus 6 karakter.')
      setLoading(false)
      return
    }

    const { error } = await supabase.auth.updateUser({ password: newPassword })
    if (error) {
      setError(error.message)
      showToast('Gagal mengubah password: ' + error.message, 'error')
    } else {
      setMessage('Password berhasil diperbarui!')
      showToast('Password berhasil diubah!', 'success')
      setNewPassword('')
      setConfirmPassword('')
    }
    setLoading(false)
  }

  return (
    <div className="max-w-xl bg-white rounded-xl p-8 border border-slate-200/80 shadow-xs space-y-6">
      <div>
        <h3 className="text-base font-bold text-slate-900">Pengaturan Akun & Keamanan</h3>
        <p className="text-xs text-slate-500 mt-0.5">Kelola informasi login, foto profil, dan ubah password administrator Anda.</p>
      </div>

      {message && <div className="p-3 rounded-lg bg-emerald-50 text-xs text-emerald-800 font-medium flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" />{message}</div>}
      {error && <div className="p-3 rounded-lg bg-rose-50 text-xs text-rose-700 font-medium flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</div>}

      <div className="space-y-6">
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="relative w-20 h-20 rounded-full overflow-hidden bg-navy-900 flex items-center justify-center flex-shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Avatar preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-gold-500 font-bold text-2xl">{email.charAt(0).toUpperCase()}</span>
            )}
            <label className="absolute bottom-0 right-0 bg-amber-500 text-white p-1.5 rounded-full cursor-pointer hover:bg-amber-600 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="sr-only"
              />
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </label>
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold text-slate-900">Foto Profil</p>
            <p className="text-xs text-slate-500 mt-0.5">Format: JPG/PNG, Maksimal 2MB. Klik ikon kamera untuk mengganti.</p>
            {avatarFile && (
              <button
                type="button"
                onClick={handleSaveAvatar}
                disabled={avatarUploading}
                className="mt-2 flex items-center gap-2 bg-amber-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-amber-600 disabled:opacity-50 transition-colors"
              >
                {avatarUploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                Simpan Foto
              </button>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700">Email Administrator</label>
          <input
            type="email"
            disabled
            value={email}
            className="mt-1 block w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500 cursor-not-allowed"
          />
        </div>

        <form onSubmit={handleUpdatePassword} className="space-y-4 pt-4 border-t border-slate-100">
          <div>
            <label className="block text-xs font-semibold text-slate-700">Password Baru</label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs shadow-xs focus:border-slate-500 focus:outline-none text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700">Konfirmasi Password Baru</label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Ulangi password baru"
              className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs shadow-xs focus:border-slate-500 focus:outline-none text-slate-900"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 bg-navy-900 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#0B2545]/90 disabled:opacity-50 transition-all"
          >
            {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Key className="w-3.5 h-3.5" />} Ubah Password
          </button>
        </form>
      </div>
    </div>
  )
}

async function uploadFileToSupabase(file: File): Promise<string | null> {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
    const filePath = `${fileName}`

    let { error: uploadError } = await supabase.storage.from('school-assets').upload(filePath, file)
    if (uploadError) {
      return URL.createObjectURL(file)
    }

    const { data } = supabase.storage.from('school-assets').getPublicUrl(filePath)
    return data.publicUrl
  } catch (err) {
    return null
  }
}

function CrudProfiles() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ section: 'profile', title: '', content: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filterSection, setFilterSection] = useState('')

  const fields = ['Bagian', 'Judul', 'Konten']

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data, error } = await supabase.from('school_profiles').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editing) {
        const { error } = await supabase.from('school_profiles').update(formData).eq('id', editing.id)
        if (!error) showToast('Profil sekolah berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from('school_profiles').insert(formData)
        if (!error) showToast('Profil sekolah berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ section: item.section, title: item.title, content: item.content })
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus data ini?')) return
    const { error } = await supabase.from('school_profiles').delete().eq('id', id)
    if (!error) showToast('Profil sekolah berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    setFormData({ section: 'profile', title: '', content: '' })
  }

  const filteredItems = items.filter(item => {
    const matchSearch = item.title?.toLowerCase().includes(search.toLowerCase()) || item.content?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterSection ? item.section === filterSection : true
    return matchSearch && matchFilter
  })

  return (
    <CrudLayout
      title="Manajemen Profil Sekolah, Sejarah & Visi Misi"
      fields={fields}
      items={filteredItems}
      loading={loading}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      editing={editing}
      formData={formData}
      setFormData={setFormData}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      search={search}
      setSearch={setSearch}
      filterComponent={
        <select
          value={filterSection}
          onChange={(e) => setFilterSection(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white text-slate-700 focus:outline-none"
        >
          <option value="">Semua Bagian</option>
          <option value="profile">Profile</option>
          <option value="history">History</option>
          <option value="vision_mission">Vision Mission</option>
        </select>
      }
      renderRow={(item) => (
        <>
          <td className="px-6 py-3.5 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 uppercase">{item.section}</span>
          </td>
          <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.title}</td>
          <td className="px-6 py-3.5 text-xs text-slate-600 max-w-xs truncate">{item.content}</td>
        </>
      )}
      formFields={[
        { name: 'section', label: 'Bagian', type: 'select', options: ['profile', 'history', 'vision_mission'], required: true },
        { name: 'title', label: 'Judul', type: 'text', required: true },
        { name: 'content', label: 'Konten Teks', type: 'textarea', required: true },
      ]}
    />
  )
}

function CrudTeachers() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ name: '', title: '', category: 'teacher', photo: '', order_index: 0 })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('')

  const fields = ['Foto', 'Nama Lengkap', 'Jabatan', 'Kategori', 'Urutan']

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data, error } = await supabase.from('teachers_staff').select('*').order('order_index', { ascending: true })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    const file = e.target.files[0]
    const url = await uploadFileToSupabase(file)
    if (url) {
      setFormData(prev => ({ ...prev, photo: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editing) {
        const { error } = await supabase.from('teachers_staff').update(formData).eq('id', editing.id)
        if (!error) showToast('Data guru/staf berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from('teachers_staff').insert(formData)
        if (!error) showToast('Guru/staf berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ name: item.name, title: item.title, category: item.category, photo: item.photo || '', order_index: item.order_index || 0 })
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus data ini?')) return
    const { error } = await supabase.from('teachers_staff').delete().eq('id', id)
    if (!error) showToast('Guru/staf berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    setFormData({ name: '', title: '', category: 'teacher', photo: '', order_index: 0 })
  }

  const filteredItems = items.filter(item => {
    const matchSearch = item.name?.toLowerCase().includes(search.toLowerCase()) || item.title?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterCategory ? item.category === filterCategory : true
    return matchSearch && matchFilter
  })

  return (
    <CrudLayout
      title="Manajemen Dewan Guru & Staf"
      fields={fields}
      items={filteredItems}
      loading={loading}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      editing={editing}
      formData={formData}
      setFormData={setFormData}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      search={search}
      setSearch={setSearch}
      filterComponent={
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white text-slate-700 focus:outline-none"
        >
          <option value="">Semua Kategori</option>
          <option value="teacher">Teacher</option>
          <option value="staff">Staff</option>
          <option value="admin">Admin</option>
        </select>
      }
      renderRow={(item) => (
        <>
          <td className="px-6 py-3.5">
            <img src={item.photo || 'https://via.placeholder.com/60'} alt={item.name} className="w-10 h-10 rounded-md object-cover border border-slate-200" />
          </td>
          <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.name}</td>
          <td className="px-6 py-3.5 text-xs text-slate-600">{item.title}</td>
          <td className="px-6 py-3.5 text-xs">
            <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 capitalize">{item.category}</span>
          </td>
          <td className="px-6 py-3.5 text-xs text-slate-500">{item.order_index}</td>
        </>
      )}
      formFields={[
        { name: 'name', label: 'Nama Lengkap', type: 'text', required: true },
        { name: 'title', label: 'Jabatan', type: 'text', required: true },
        { name: 'category', label: 'Kategori', type: 'select', options: ['teacher', 'staff', 'admin'], required: true },
        { name: 'order_index', label: 'Urutan Tampil', type: 'number', required: true },
        { name: 'photo', label: 'Foto Guru/Staf', type: 'file', onFileUpload: handleFileUpload, uploading, preview: formData.photo },
      ]}
    />
  )
}

function CrudFacilities() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ name: '', description: '', image: '', capacity: '', order_index: 0 })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')

  const fields = ['Foto', 'Nama Fasilitas', 'Deskripsi', 'Kapasitas', 'Urutan']

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data, error } = await supabase.from('facilities').select('*').order('order_index', { ascending: true })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    const file = e.target.files[0]
    const url = await uploadFileToSupabase(file)
    if (url) {
      setFormData(prev => ({ ...prev, image: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editing) {
        const { error } = await supabase.from('facilities').update(formData).eq('id', editing.id)
        if (!error) showToast('Sarana prasarana berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from('facilities').insert(formData)
        if (!error) showToast('Sarana prasarana berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ name: item.name, description: item.description || '', image: item.image || '', capacity: item.capacity || '', order_index: item.order_index || 0 })
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus data ini?')) return
    const { error } = await supabase.from('facilities').delete().eq('id', id)
    if (!error) showToast('Sarana prasarana berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    setFormData({ name: '', description: '', image: '', capacity: '', order_index: 0 })
  }

  const filteredItems = items.filter(item => item.name?.toLowerCase().includes(search.toLowerCase()) || item.description?.toLowerCase().includes(search.toLowerCase()))

  return (
    <CrudLayout
      title="Manajemen Sarana & Fasilitas"
      fields={fields}
      items={filteredItems}
      loading={loading}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      editing={editing}
      formData={formData}
      setFormData={setFormData}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      search={search}
      setSearch={setSearch}
      renderRow={(item) => (
        <>
          <td className="px-6 py-3.5">
            <img src={item.image || 'https://via.placeholder.com/80x60'} alt={item.name} className="w-14 h-10 rounded-md object-cover border border-slate-200" />
          </td>
          <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.name}</td>
          <td className="px-6 py-3.5 text-xs text-slate-600 max-w-xs truncate">{item.description || '-'}</td>
          <td className="px-6 py-3.5 text-xs text-slate-600">{item.capacity || '-'}</td>
          <td className="px-6 py-3.5 text-xs text-slate-500">{item.order_index}</td>
        </>
      )}
      formFields={[
        { name: 'name', label: 'Nama Fasilitas', type: 'text', required: true },
        { name: 'description', label: 'Deskripsi', type: 'textarea' },
        { name: 'capacity', label: 'Kapasitas', type: 'text' },
        { name: 'order_index', label: 'Urutan Tampil', type: 'number', required: true },
        { name: 'image', label: 'Foto Fasilitas', type: 'file', onFileUpload: handleFileUpload, uploading, preview: formData.image },
      ]}
    />
  )
}

function CrudKesiswaan() {
  const [activeTab, setActiveTab] = useState('extracurriculars')
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ name: '', description: '', schedule: '', icon_name: '', image: '', title: '', author: '', category: '', year: new Date().getFullYear().toString() })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')

  const tabs = [
    { id: 'extracurriculars', label: 'Ekstrakurikuler', fields: ['Foto', 'Nama Ekskul', 'Deskripsi', 'Jadwal'] },
    { id: 'achievements', label: 'Prestasi Siswa', fields: ['Foto', 'Judul Prestasi', 'Kategori', 'Tahun'] },
    { id: 'creative_space', label: 'Ruang Kreatif', fields: ['Foto', 'Judul Karya', 'Penulis', 'Deskripsi'] },
  ]

  useEffect(() => { fetchData() }, [activeTab])

  const fetchData = async () => {
    setLoading(true)
    const { data, error } = await supabase.from(activeTab).select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    const file = e.target.files[0]
    const url = await uploadFileToSupabase(file)
    if (url) {
      setFormData(prev => ({ ...prev, image: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      let payload: any
      if (activeTab === 'extracurriculars') {
        payload = { name: formData.name, description: formData.description, schedule: formData.schedule, icon_name: formData.icon_name, image: formData.image }
      } else if (activeTab === 'achievements') {
        payload = { title: formData.title, category: formData.category, year: formData.year, description: formData.description, image: formData.image }
      } else {
        payload = { title: formData.title, author: formData.author, description: formData.description, image: formData.image }
      }

      if (editing) {
        const { error } = await supabase.from(activeTab).update(payload).eq('id', editing.id)
        if (!error) showToast('Data kesiswaan berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from(activeTab).insert(payload)
        if (!error) showToast('Data kesiswaan berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    if (activeTab === 'extracurriculars') {
      setFormData({ 
        name: item.name, description: item.description || '', schedule: item.schedule || '', icon_name: item.icon_name || '', image: item.image || '',
        title: '', author: '', category: '', year: '' 
      })
    } else if (activeTab === 'achievements') {
      setFormData({ 
        title: item.title, category: item.category || '', year: item.year, description: item.description || '', image: item.image || '',
        name: '', schedule: '', icon_name: '', author: '' 
      })
    } else {
      setFormData({ 
        title: item.title, author: item.author || '', description: item.description || '', image: item.image || '',
        name: '', schedule: '', icon_name: '', category: '', year: '' 
      })
    }
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus data ini?')) return
    const { error } = await supabase.from(activeTab).delete().eq('id', id)
    if (!error) showToast('Data kesiswaan berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    if (activeTab === 'extracurriculars') setFormData({ name: '', description: '', schedule: '', icon_name: '', image: '', title: '', author: '', category: '', year: '' })
    else if (activeTab === 'achievements') setFormData({ title: '', category: '', year: new Date().getFullYear().toString(), description: '', image: '', name: '', schedule: '', icon_name: '', author: '' })
    else setFormData({ title: '', author: '', description: '', image: '', name: '', schedule: '', icon_name: '', category: '', year: '' })
  }

  const filteredItems = items.filter(item => {
    const term = search.toLowerCase()
    return item.name?.toLowerCase().includes(term) || item.title?.toLowerCase().includes(term) || item.description?.toLowerCase().includes(term)
  })

  const currentTab = tabs.find(t => t.id === activeTab)!
  const fields = currentTab.fields

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-base font-bold text-slate-900">Manajemen Kesiswaan & Prestasi</h2>
        <div className="flex flex-wrap gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setModalOpen(false); setSearch(''); }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${activeTab === tab.id ? 'bg-navy-900 text-white' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari data..."
            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none bg-white"
          />
        </div>
        <button onClick={() => { resetForm(); setModalOpen(true); }} className="flex items-center gap-2 bg-navy-900 text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-xs hover:bg-[#0B2545]/90 transition-all w-full sm:w-auto justify-center">
          <Plus className="w-3.5 h-3.5" /> Tambah {currentTab.label}
        </button>
      </div>

      <div className="bg-white shadow-xs border border-slate-200/80 rounded-xl overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {fields.map((f, i) => (
                <th key={i} className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{f}</th>
              ))}
              <th className="px-6 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {loading ? (
              <tr><td colSpan={fields.length + 1} className="px-6 py-12 text-center"><Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto" /></td></tr>
            ) : filteredItems.length === 0 ? (
              <tr><td colSpan={fields.length + 1} className="px-6 py-12 text-center text-xs text-slate-500">Belum ada data</td></tr>
            ) : (
              filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-3.5">
                    <img src={item.image || 'https://via.placeholder.com/80x60'} alt="Preview" className="w-14 h-10 rounded-md object-cover border border-slate-200" />
                  </td>
                  {activeTab === 'extracurriculars' && (
                    <>
                      <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.name}</td>
                      <td className="px-6 py-3.5 text-xs text-slate-600 max-w-xs truncate">{item.description || '-'}</td>
                      <td className="px-6 py-3.5 text-xs text-slate-600">{item.schedule || '-'}</td>
                    </>
                  )}
                  {activeTab === 'achievements' && (
                    <>
                      <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.title}</td>
                      <td className="px-6 py-3.5 text-xs">
                        <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-700">{item.category || '-'}</span>
                      </td>
                      <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.year}</td>
                    </>
                  )}
                  {activeTab === 'creative_space' && (
                    <>
                      <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.title}</td>
                      <td className="px-6 py-3.5 text-xs text-slate-600">{item.author || '-'}</td>
                      <td className="px-6 py-3.5 text-xs text-slate-600 max-w-xs truncate">{item.description || '-'}</td>
                    </>
                  )}
                  <td className="px-6 py-3.5 text-right text-xs font-medium space-x-2">
                    <button onClick={() => handleEdit(item)} className="text-slate-600 hover:text-slate-900 p-1 rounded hover:bg-slate-100"><Edit className="w-4 h-4 inline" /></button>
                    <button onClick={() => handleDelete(item.id)} className="text-rose-600 hover:text-rose-900 p-1 rounded hover:bg-rose-50"><Trash2 className="w-4 h-4 inline" /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); resetForm(); }}>
          <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">Tambah {currentTab.label}</h3>
          {error && <div className="mb-4 p-3 rounded-lg bg-rose-50 text-xs text-rose-700 flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {activeTab === 'extracurriculars' && (
              <>
                <FormField name="name" label="Nama Ekstrakurikuler" type="text" value={formData.name} onChange={setFormData} required />
                <FormField name="description" label="Deskripsi" type="textarea" value={formData.description} onChange={setFormData} />
                <FormField name="schedule" label="Jadwal" type="text" value={formData.schedule} onChange={setFormData} placeholder="Contoh: Senin, 15:00 - 17:00" />
                <FormField name="icon_name" label="Nama Ikon" type="text" value={formData.icon_name} onChange={setFormData} />
                <FormField name="image" label="Foto Kegiatan" type="file" onFileUpload={handleFileUpload} uploading={uploading} preview={formData.image} />
              </>
            )}
            {activeTab === 'achievements' && (
              <>
                <FormField name="title" label="Judul Prestasi" type="text" value={formData.title} onChange={setFormData} required />
                <FormField name="category" label="Kategori" type="text" value={formData.category} onChange={setFormData} placeholder="Contoh: Akademik / Non-Akademik" />
                <FormField name="year" label="Tahun" type="number" value={formData.year} onChange={setFormData} required />
                <FormField name="description" label="Deskripsi" type="textarea" value={formData.description} onChange={setFormData} />
                <FormField name="image" label="Foto / Bukti Prestasi" type="file" onFileUpload={handleFileUpload} uploading={uploading} preview={formData.image} />
              </>
            )}
            {activeTab === 'creative_space' && (
              <>
                <FormField name="title" label="Judul Karya" type="text" value={formData.title} onChange={setFormData} required />
                <FormField name="author" label="Nama Penulis/Siswa" type="text" value={formData.author} onChange={setFormData} />
                <FormField name="description" label="Deskripsi" type="textarea" value={formData.description} onChange={setFormData} />
                <FormField name="image" label="Foto Karya" type="file" onFileUpload={handleFileUpload} uploading={uploading} preview={formData.image} />
              </>
            )}
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
              <button type="button" onClick={() => { setModalOpen(false); resetForm(); }} className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
              <button type="submit" disabled={saving} className="px-4 py-2 bg-navy-900 text-white rounded-lg text-xs font-semibold hover:bg-[#0B2545]/90 disabled:opacity-50 flex items-center gap-1.5">
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />} {editing ? 'Update' : 'Simpan'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

function CrudPosts() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ title: '', slug: '', category: 'news', excerpt: '', content: '', image: '', is_featured: false })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')
  const [filterCat, setFilterCat] = useState('')

  const fields = ['Thumbnail', 'Judul Berita / Agenda', 'Kategori', 'Status', 'Tanggal']

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data, error } = await supabase.from('posts').select('*').order('published_at', { ascending: false })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    const file = e.target.files[0]
    const url = await uploadFileToSupabase(file)
    if (url) {
      setFormData(prev => ({ ...prev, image: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      const payload = {
        ...formData,
        slug: formData.slug || formData.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        published_at: new Date().toISOString(),
      }

      if (editing) {
        const { error } = await supabase.from('posts').update(payload).eq('id', editing.id)
        if (!error) showToast('Berita/agenda berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from('posts').insert(payload)
        if (!error) showToast('Berita/agenda berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ title: item.title, slug: item.slug, category: item.category, excerpt: item.excerpt || '', content: item.content || '', image: item.image || '', is_featured: item.is_featured || false })
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus data ini?')) return
    const { error } = await supabase.from('posts').delete().eq('id', id)
    if (!error) showToast('Berita/agenda berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    setFormData({ title: '', slug: '', category: 'news', excerpt: '', content: '', image: '', is_featured: false })
  }

  const filteredItems = items.filter(item => {
    const matchSearch = item.title?.toLowerCase().includes(search.toLowerCase()) || item.excerpt?.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filterCat ? item.category === filterCat : true
    return matchSearch && matchFilter
  })

  return (
    <CrudLayout
      title="Manajemen Berita & Agenda"
      fields={fields}
      items={filteredItems}
      loading={loading}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      editing={editing}
      formData={formData}
      setFormData={setFormData}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      search={search}
      setSearch={setSearch}
      filterComponent={
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs bg-white text-slate-700 focus:outline-none"
        >
          <option value="">Semua Kategori</option>
          <option value="news">News</option>
          <option value="agenda">Agenda</option>
          <option value="article">Article</option>
        </select>
      }
      renderRow={(item) => (
        <>
          <td className="px-6 py-3.5">
            <img src={item.image || 'https://via.placeholder.com/80x60'} alt="Thumbnail" className="w-14 h-10 rounded-md object-cover border border-slate-200" />
          </td>
          <td className="px-6 py-3.5 text-xs font-semibold text-slate-900 max-w-xs truncate">{item.title}</td>
          <td className="px-6 py-3.5 text-xs">
            <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 uppercase">{item.category}</span>
          </td>
          <td className="px-6 py-3.5 text-xs">
            <span className={`px-2.5 py-0.5 rounded ${item.is_featured ? 'bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-700'}`}>
              {item.is_featured ? 'Unggulan' : 'Biasa'}
            </span>
          </td>
          <td className="px-6 py-3.5 text-xs text-slate-500">{new Date(item.published_at).toLocaleDateString('id-ID')}</td>
        </>
      )}
      formFields={[
        { name: 'title', label: 'Judul', type: 'text', required: true },
        { name: 'slug', label: 'Slug (URL)', type: 'text', placeholder: 'otomatis dari judul' },
        { name: 'category', label: 'Kategori', type: 'select', options: ['news', 'agenda', 'article'], required: true },
        { name: 'excerpt', label: 'Ringkasan Singkat', type: 'textarea' },
        { name: 'content', label: 'Isi Konten Lengkap', type: 'textarea', required: true },
        { name: 'is_featured', label: 'Jadikan Berita Utama (Featured)', type: 'checkbox' },
        { name: 'image', label: 'Thumbnail Berita', type: 'file', onFileUpload: handleFileUpload, uploading, preview: formData.image },
      ]}
    />
  )
}

function CrudGalleries() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ title: '', category: '', image_url: '', order_index: 0 })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')

  const fields = ['Foto Media', 'Judul Dokumentasi', 'Kategori', 'Urutan']

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data, error } = await supabase.from('galleries').select('*').order('order_index', { ascending: true })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    const file = e.target.files[0]
    const url = await uploadFileToSupabase(file)
    if (url) {
      setFormData(prev => ({ ...prev, image_url: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editing) {
        const { error } = await supabase.from('galleries').update(formData).eq('id', editing.id)
        if (!error) showToast('Galeri berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from('galleries').insert(formData)
        if (!error) showToast('Galeri berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ title: item.title, category: item.category || '', image_url: item.image_url || '', order_index: item.order_index || 0 })
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus data ini?')) return
    const { error } = await supabase.from('galleries').delete().eq('id', id)
    if (!error) showToast('Galeri berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    setFormData({ title: '', category: '', image_url: '', order_index: 0 })
  }

  const filteredItems = items.filter(item => item.title?.toLowerCase().includes(search.toLowerCase()) || item.category?.toLowerCase().includes(search.toLowerCase()))

  return (
    <CrudLayout
      title="Manajemen Galeri Dokumentasi"
      fields={fields}
      items={filteredItems}
      loading={loading}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      editing={editing}
      formData={formData}
      setFormData={setFormData}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      search={search}
      setSearch={setSearch}
      renderRow={(item) => (
        <>
          <td className="px-6 py-3.5">
            <img src={item.image_url || 'https://via.placeholder.com/80x60'} alt="Gallery" className="w-14 h-10 rounded-md object-cover border border-slate-200" />
          </td>
          <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.title}</td>
          <td className="px-6 py-3.5 text-xs text-slate-600">{item.category || '-'}</td>
          <td className="px-6 py-3.5 text-xs text-slate-500">{item.order_index}</td>
        </>
      )}
      formFields={[
        { name: 'title', label: 'Judul Foto / Video', type: 'text', required: true },
        { name: 'category', label: 'Kategori', type: 'text', placeholder: 'Contoh: Kegiatan, Fasilitas' },
        { name: 'order_index', label: 'Urutan Tampil', type: 'number', required: true },
        { name: 'image_url', label: 'Upload Foto Galeri', type: 'file', onFileUpload: handleFileUpload, uploading, preview: formData.image_url },
      ]}
    />
  )
}

function CrudDocuments() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ title: '', file_size: '', file_url: '' })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')

  const fields = ['Nama Dokumen', 'Ukuran File', 'Aksi File', 'Tanggal Upload']

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data, error } = await supabase.from('documents').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    const file = e.target.files[0]
    const url = await uploadFileToSupabase(file)
    if (url) {
      setFormData(prev => ({ ...prev, file_url: url, file_size: `${(file.size / (1024*1024)).toFixed(1)} MB` }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editing) {
        const { error } = await supabase.from('documents').update(formData).eq('id', editing.id)
        if (!error) showToast('Dokumen berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from('documents').insert(formData)
        if (!error) showToast('Dokumen berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ title: item.title, file_size: item.file_size || '', file_url: item.file_url || '' })
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus data ini?')) return
    const { error } = await supabase.from('documents').delete().eq('id', id)
    if (!error) showToast('Dokumen berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    setFormData({ title: '', file_size: '', file_url: '' })
  }

  const filteredItems = items.filter(item => item.title?.toLowerCase().includes(search.toLowerCase()))

  return (
    <CrudLayout
      title="Manajemen Dokumen & Unduhan Resmi"
      fields={fields}
      items={filteredItems}
      loading={loading}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      editing={editing}
      formData={formData}
      setFormData={setFormData}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      search={search}
      setSearch={setSearch}
      renderRow={(item) => (
        <>
          <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.title}</td>
          <td className="px-6 py-3.5 text-xs text-slate-600">{item.file_size || '1.0 MB'}</td>
          <td className="px-6 py-3.5 text-xs">
            <a href={item.file_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded transition-colors font-medium">
              <Eye className="w-3.5 h-3.5" /> Buka File
            </a>
          </td>
          <td className="px-6 py-3.5 text-xs text-slate-500">{new Date(item.created_at).toLocaleDateString('id-ID')}</td>
        </>
      )}
      formFields={[
        { name: 'title', label: 'Nama Dokumen', type: 'text', required: true },
        { name: 'file_size', label: 'Ukuran File', type: 'text', placeholder: 'Contoh: 2.4 MB' },
        { name: 'file_url', label: 'Upload File PDF / Lampiran', type: 'file', onFileUpload: handleFileUpload, uploading, preview: formData.file_url },
      ]}
    />
  )
}

function CrudLayout({ 
  title, fields, items, loading, modalOpen, setModalOpen, editing, formData, setFormData, 
  saving, error, onSubmit, onEdit, onDelete, renderRow, formFields, search, setSearch, filterComponent 
}: any) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <button onClick={() => { setFormData({}); setModalOpen(true); }} className="flex items-center gap-2 bg-navy-900 text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-xs hover:bg-[#0B2545]/90 transition-all w-full sm:w-auto justify-center">
          <Plus className="w-3.5 h-3.5" /> Tambah Data
        </button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 bg-white p-3 rounded-xl border border-slate-200/80 shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search || ''}
            onChange={(e) => setSearch && setSearch(e.target.value)}
            placeholder="Cari data..."
            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-300 text-xs focus:outline-none bg-white"
          />
        </div>
        {filterComponent && (
          <div className="w-full sm:w-auto flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Filter:</span>
            {filterComponent}
          </div>
        )}
      </div>

      <div className="bg-white shadow-xs border border-slate-200/80 rounded-xl overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              {fields.map((f: string, i: number) => (
                <th key={i} className="px-6 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">{f}</th>
              ))}
              <th className="px-6 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {loading ? (
              <tr><td colSpan={fields.length + 1} className="px-6 py-12 text-center"><Loader2 className="w-6 h-6 animate-spin text-slate-400 mx-auto" /></td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={fields.length + 1} className="px-6 py-12 text-center text-xs text-slate-500">Tidak ada data ditemukan</td></tr>
            ) : (
              items.map((item: any) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  {renderRow(item)}
                  <td className="px-6 py-3.5 text-right text-xs font-medium space-x-2">
                    <button onClick={() => onEdit(item)} className="text-slate-600 hover:text-slate-900 p-1 rounded hover:bg-slate-100"><Edit className="w-4 h-4 inline" /></button>
                    <button onClick={() => onDelete(item.id)} className="text-rose-600 hover:text-rose-900 p-1 rounded hover:bg-rose-50"><Trash2 className="w-4 h-4 inline" /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">{editing ? 'Edit Data' : 'Tambah Data Baru'}</h3>
            <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-4 h-4" /></button>
          </div>
          {error && <div className="mb-4 p-3 rounded-lg bg-rose-50 text-xs text-rose-700 flex items-center gap-2"><AlertCircle className="w-4 h-4" />{error}</div>}
          <form onSubmit={onSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto px-1">
            {formFields.map((field: any) => (
              <FormField
                key={field.name}
                name={field.name}
                label={field.label}
                type={field.type}
                value={formData[field.name]}
                onChange={setFormData}
                required={field.required}
                options={field.options}
                placeholder={field.placeholder}
                onFileUpload={field.onFileUpload}
                uploading={field.uploading}
                preview={field.preview}
              />
            ))}
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50">Batal</button>
              <button type="submit" disabled={saving} className="px-4 py-2 bg-navy-900 text-white rounded-lg text-xs font-semibold hover:bg-[#0B2545]/90 disabled:opacity-50 flex items-center gap-1.5">
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}{editing ? 'Update' : 'Simpan'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}

function Modal({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!isOpen) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-2xs p-4" onClick={onClose}>
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-xl border border-slate-200" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}

function FormField({ name, label, type, value, onChange, required, options, placeholder, onFileUpload, uploading, preview }: any) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (type === 'checkbox') {
      const target = e.target as HTMLInputElement;
      onChange((prev: any) => ({ ...prev, [name]: target.checked }))
    } else {
      onChange((prev: any) => ({ ...prev, [name]: e.target.value }))
    }
  }

  if (type === 'file') {
    return (
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700">{label} {required && <span className="text-rose-500">*</span>}</label>
        <div className="flex items-center gap-3">
          {preview && (
            <div className="w-12 h-12 rounded border border-slate-200 overflow-hidden bg-slate-50 flex-shrink-0">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex-1">
            <label className="flex flex-col items-center justify-center w-full h-20 border border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100 transition-colors">
              <div className="flex flex-col items-center justify-center pt-2 pb-2">
                {uploading ? (
                  <Loader2 className="w-5 h-5 animate-spin text-slate-600" />
                ) : (
                  <>
                    <Upload className="w-4 h-4 mb-1 text-slate-400" />
                    <p className="text-[11px] text-slate-500"><span className="font-medium">Klik untuk upload</span></p>
                  </>
                )}
              </div>
              <input type="file" className="hidden" onChange={onFileUpload} accept="image/*,.pdf" />
            </label>
          </div>
        </div>
        <input
          type="text"
          value={value || ''}
          onChange={handleChange}
          placeholder="Atau masukkan URL file..."
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 shadow-xs focus:border-slate-500 focus:outline-none"
        />
      </div>
    )
  }

  if (type === 'textarea') {
    return (
      <div>
        <label className="block text-xs font-semibold text-slate-700">{label} {required && <span className="text-rose-500">*</span>}</label>
        <textarea
          name={name}
          value={value || ''}
          onChange={handleChange}
          required={required}
          placeholder={placeholder}
          rows={3}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs shadow-xs focus:border-slate-500 focus:outline-none text-slate-900"
        />
      </div>
    )
  }

  if (type === 'select') {
    return (
      <div>
        <label className="block text-xs font-semibold text-slate-700">{label} {required && <span className="text-rose-500">*</span>}</label>
        <select
          name={name}
          value={value || ''}
          onChange={handleChange}
          required={required}
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs shadow-xs focus:border-slate-500 focus:outline-none text-slate-900 bg-white"
        >
          <option value="">Pilih...</option>
          {options?.map((opt: string) => (
            <option key={opt} value={opt}>{opt.charAt(0).toUpperCase() + opt.slice(1)}</option>
          ))}
        </select>
      </div>
    )
  }

  if (type === 'checkbox') {
    return (
      <div className="flex items-center py-1">
        <input
          type="checkbox"
          name={name}
          checked={value || false}
          onChange={handleChange}
          className="h-4 w-4 text-navy-900 border-slate-300 rounded focus:ring-slate-500"
        />
        <label htmlFor={name} className="ml-2 block text-xs font-semibold text-slate-700">{label}</label>
      </div>
    )
  }

  return (
    <div>
      <label className="block text-xs font-semibold text-slate-700">{label} {required && <span className="text-rose-500">*</span>}</label>
      <input
        type={type}
        name={name}
        value={value || ''}
        onChange={handleChange}
        required={required}
        placeholder={placeholder}
        className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-xs shadow-xs focus:border-slate-500 focus:outline-none text-slate-900"
      />
    </div>
  )
}

function CrudTestimonials() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<any | null>(null)
  const [formData, setFormData] = useState({ name: '', role: '', content: '', photo: '', rating: 5, is_featured: false })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [search, setSearch] = useState('')

  const fields = ['Foto', 'Nama', 'Peran / Jabatan', 'Rating', 'Unggulan', 'Isi Testimoni']

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    const { data, error } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false })
    if (error) console.error(error)
    else setItems(data || [])
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return
    setUploading(true)
    const file = e.target.files[0]
    const url = await uploadFileToSupabase(file)
    if (url) {
      setFormData(prev => ({ ...prev, photo: url }))
    }
    setUploading(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      if (editing) {
        const { error } = await supabase.from('testimonials').update(formData).eq('id', editing.id)
        if (!error) showToast('Testimoni berhasil diperbarui')
        else showToast('Gagal memperbarui: ' + error.message, 'error')
        if (error) throw error
      } else {
        const { error } = await supabase.from('testimonials').insert(formData)
        if (!error) showToast('Testimoni berhasil ditambahkan')
        else showToast('Gagal menambahkan: ' + error.message, 'error')
        if (error) throw error
      }
      fetchData()
      setModalOpen(false)
      resetForm()
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ name: item.name, role: item.role, content: item.content, photo: item.photo || '', rating: item.rating || 5, is_featured: item.is_featured || false })
    setModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus testimoni ini?')) return
    const { error } = await supabase.from('testimonials').delete().eq('id', id)
    if (!error) showToast('Testimoni berhasil dihapus')
    else showToast('Gagal menghapus: ' + error.message, 'error')
    if (error) alert(error.message)
    else fetchData()
  }

  const resetForm = () => {
    setEditing(null)
    setFormData({ name: '', role: '', content: '', photo: '', rating: 5, is_featured: false })
  }

  const filteredItems = items.filter(item => item.name?.toLowerCase().includes(search.toLowerCase()) || item.role?.toLowerCase().includes(search.toLowerCase()) || item.content?.toLowerCase().includes(search.toLowerCase()))

  return (
    <CrudLayout
      title="Manajemen Testimoni Alumni & Orang Tua"
      fields={fields}
      items={filteredItems}
      loading={loading}
      modalOpen={modalOpen}
      setModalOpen={setModalOpen}
      editing={editing}
      formData={formData}
      setFormData={setFormData}
      saving={saving}
      error={error}
      onSubmit={handleSubmit}
      onEdit={handleEdit}
      onDelete={handleDelete}
      search={search}
      setSearch={setSearch}
      renderRow={(item) => (
        <>
          <td className="px-6 py-3.5">
            <img src={item.photo || 'https://via.placeholder.com/60'} alt={item.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
          </td>
          <td className="px-6 py-3.5 text-xs font-semibold text-slate-900">{item.name}</td>
          <td className="px-6 py-3.5 text-xs text-slate-600">{item.role}</td>
          <td className="px-6 py-3.5 text-xs">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < (item.rating || 5) ? 'text-amber-400 fill-current' : 'text-slate-200'}`} />
              ))}
            </div>
          </td>
          <td className="px-6 py-3.5 text-xs">
            <span className={`px-2.5 py-0.5 rounded ${item.is_featured ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}>
              {item.is_featured ? 'Ya' : 'Tidak'}
            </span>
          </td>
          <td className="px-6 py-3.5 text-xs text-slate-600 max-w-xs truncate">{item.content}</td>
        </>
      )}
      formFields={[
        { name: 'name', label: 'Nama Lengkap', type: 'text', required: true },
        { name: 'role', label: 'Peran / Jabatan (Contoh: Alumni TKJ 2024 / Orang Tua Siswa)', type: 'text', required: true },
        { name: 'content', label: 'Isi Testimoni', type: 'textarea', required: true },
        { name: 'rating', label: 'Rating (1-5)', type: 'number', required: true },
        { name: 'is_featured', label: 'Tampilkan di Halaman Utama (Featured)', type: 'checkbox' },
        { name: 'photo', label: 'Foto Pemberi Testimoni', type: 'file', onFileUpload: handleFileUpload, uploading, preview: formData.photo },
      ]}
    />
  )
}
