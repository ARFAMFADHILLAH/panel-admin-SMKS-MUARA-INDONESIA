'use client'

import { useState, useEffect, useCallback } from 'react'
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
import { useApi } from '@/hooks/useApi'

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
  const api = useApi()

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
    api.auth.getMe().then(({ data }) => {
      if (data?.admin) {
        const email = data.admin.email || ''
        const namePart = email.split('@')[0]
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1)
        setAdminName(formattedName)
      }
    })
  }, [api])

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
    await api.auth.logout()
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

      {/* Sidebar */}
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

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200/80 flex items-center justify-between px-8 shadow-xs">
          <div className="flex items-center gap-4">
            <button className="md:hidden text-slate-600 hover:text-slate-900" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-slate-900">
              {menuItems.find(m => m.id === activeMenu)?.label || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-medium text-slate-900">{currentDateTime.greeting}</p>
              <p className="text-[10px] text-slate-500">{currentDateTime.dayDate}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center overflow-hidden border border-amber-200">
                {avatarUrl ? (
                  <Image src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs font-bold text-amber-700">{adminName.charAt(0)}</span>
                )}
              </div>
              <div className="hidden sm:block text-right">
                <p className="text-xs font-semibold text-slate-900">{adminName}</p>
                <p className="text-[10px] text-slate-500">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {activeMenu === 'dashboard' && <DashboardOverview api={api} />}
          {activeMenu === 'profiles' && <CrudProfiles api={api} />}
          {activeMenu === 'teachers' && <CrudTeachers api={api} />}
          {activeMenu === 'facilities' && <CrudFacilities api={api} />}
          {activeMenu === 'kesiswaan' && <CrudKesiswaan api={api} />}
          {activeMenu === 'posts' && <CrudPosts api={api} />}
          {activeMenu === 'galleries' && <CrudGalleries api={api} />}
          {activeMenu === 'documents' && <CrudDocuments api={api} />}
          {activeMenu === 'testimonials' && <CrudTestimonials api={api} />}
          {activeMenu === 'account' && <AdminAccountSettings api={api} />}
        </main>
      </div>
    </div>
  )
}

// Dashboard Overview Component
function DashboardOverview({ api }: { api: ReturnType<typeof useApi> }) {
  const [stats, setStats] = useState({ profiles: 0, teachers: 0, facilities: 0, posts: 0, docs: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.stats.get().then(data => { setStats(data); setLoading(false) }).catch(() => setLoading(false))
  }, [api])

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

        <div className="bg-gradient-to-br from-navy-900 via-navy-800 to-amber-900 text-white rounded-xl p-6 border border-amber-700 shadow-xs flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 block mb-1">Institusi</span>
            <h4 className="text-sm font-bold mb-2">SMKS Muara Indonesia Jakarta</h4>
            <p className="text-xs text-amber-200 leading-relaxed">
              Jl. Cipinang Muara 3 Kav PLN, Jatinegara, Jakarta Timur.
            </p>
          </div>
          <div className="pt-4 mt-4 border-t border-amber-800 text-[10px] text-amber-300">
            Admin Panel v2.0 • Standar Korporat
          </div>
        </div>
      </div>
    </div>
  )
}

// Base CRUD Component Template
function CrudWrapper({ 
  title, 
  api, 
  columns, 
  getData, 
  createData, 
  updateData, 
  deleteData,
  formFields,
  searchable = true
}: any) {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<any | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<any>({})
  const [search, setSearch] = useState('')
  const [formLoading, setFormLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const result = await getData()
      // Ensure result is an array
      setData(Array.isArray(result) ? result : [])
    } catch (error) {
      showToast('Gagal memuat data', 'error')
      setData([])
    } finally {
      setLoading(false)
    }
  }, [getData])

  useEffect(() => { fetchData() }, [fetchData])

  const handleSearch = (item: any) => {
    if (!search) return true
    return columns.some((col: any) => 
      item[col.key]?.toString().toLowerCase().includes(search.toLowerCase())
    )
  }

  const filteredData = data.filter(handleSearch)

  const resetForm = () => {
    setFormData({})
    setEditing(null)
    setShowForm(false)
    setErrors({})
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormLoading(true)
    setErrors({})
    
    try {
      if (editing) {
        await updateData({ ...formData, id: editing.id })
        showToast('Data berhasil diperbarui', 'success')
      } else {
        await createData(formData)
        showToast('Data berhasil ditambahkan', 'success')
      }
      resetForm()
      fetchData()
    } catch (error: any) {
      showToast(error.message || 'Gagal menyimpan data', 'error')
    } finally {
      setFormLoading(false)
    }
  }

  const handleEdit = (item: any) => {
    setEditing(item)
    setFormData({ ...item })
    setShowForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return
    try {
      await deleteData(id)
      showToast('Data berhasil dihapus', 'success')
      fetchData()
    } catch (error) {
      showToast('Gagal menghapus data', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => { resetForm(); setShowForm(true); }}
            className="px-4 py-2 bg-navy-900 text-white text-sm font-medium rounded-lg hover:bg-navy-800 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Tambah
          </button>
        </div>
      </div>

      {/* Search */}
      {searchable && (
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
        </div>
      )}

      {/* Data Table */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-amber-500 mx-auto mb-2" />
            <p className="text-sm text-slate-500">Memuat data...</p>
          </div>
        ) : filteredData.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-500">Tidak ada data</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  {columns.map((col: any) => (
                    <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {col.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredData.map((item: any) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    {columns.map((col: any) => (
                      <td key={col.key} className="px-4 py-3 text-sm text-slate-700">
                        {col.render ? col.render(item[col.key], item) : item[col.key] || '-'}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">{editing ? 'Edit' : 'Tambah'} {title}</h3>
              <button onClick={resetForm} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formFields.map((field: any) => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-slate-700 mb-1">{field.label}</label>
                  {field.type === 'textarea' ? (
                    <textarea
                      value={formData[field.key] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      rows={field.rows || 3}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      value={formData[field.key] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    >
                      <option value="">Pilih...</option>
                      {field.options?.map((opt: any) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  ) : field.type === 'file' ? (
                    <input
                      type="file"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (file) {
                          const reader = new FileReader()
                          reader.onload = () => {
                            setFormData({ ...formData, [field.key]: reader.result })
                          }
                          reader.readAsDataURL(file)
                        }
                      }}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      accept={field.accept}
                    />
                  ) : (
                    <input
                      type={field.type || 'text'}
                      value={formData[field.key] || ''}
                      onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  )}
                  {errors[field.key] && <p className="mt-1 text-xs text-rose-600">{errors[field.key]}</p>}
                </div>
              ))}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={formLoading}
                  className="px-4 py-2 bg-navy-900 text-white rounded-lg hover:bg-navy-800 disabled:opacity-50 transition-colors flex items-center gap-2"
                >
                  {formLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  {editing ? 'Simpan Perubahan' : 'Tambah Data'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

// Specific CRUD Components
function CrudProfiles({ api }: { api: ReturnType<typeof useApi> }) {
  return (
    <CrudWrapper
      title="Profil & Visi Misi"
      api={api}
      getData={api.schoolProfile.get}
      createData={api.schoolProfile.update}
      updateData={api.schoolProfile.update}
      deleteData={async () => {}}
      columns={[
        { key: 'school_name', label: 'Nama Sekolah' },
        { key: 'accreditation', label: 'Akreditasi' },
        { key: 'address', label: 'Alamat' },
        { key: 'phone', label: 'Telepon' },
        { key: 'email', label: 'Email' },
      ]}
      formFields={[
        { key: 'school_name', label: 'Nama Sekolah', required: true },
        { key: 'tagline', label: 'Tagline' },
        { key: 'accreditation', label: 'Akreditasi' },
        { key: 'address', label: 'Alamat', type: 'textarea' },
        { key: 'phone', label: 'Telepon', type: 'tel' },
        { key: 'email', label: 'Email', type: 'email' },
        { key: 'total_students', label: 'Total Siswa', type: 'number' },
        { key: 'total_teachers', label: 'Total Guru', type: 'number' },
        { key: 'total_classrooms', label: 'Total Kelas', type: 'number' },
        { key: 'total_laboratories', label: 'Total Lab', type: 'number' },
        { key: 'principal_name', label: 'Nama Kepala Sekolah' },
        { key: 'principal_greeting', label: 'Sapaan Kepala Sekolah' },
        { key: 'principal_message', label: 'Pesan Kepala Sekolah', type: 'textarea' },
        { key: 'principal_photo', label: 'Foto Kepala Sekolah (Base64)', type: 'file', accept: 'image/*' },
      ]}
    />
  )
}

function CrudTeachers({ api }: { api: ReturnType<typeof useApi> }) {
  return (
    <CrudWrapper
      title="Dewan Guru & Staf"
      api={api}
      getData={api.teachers.get}
      createData={api.teachers.create}
      updateData={api.teachers.update}
      deleteData={api.teachers.delete}
      columns={[
        { key: 'name', label: 'Nama' },
        { key: 'title', label: 'Jabatan' },
        { key: 'category', label: 'Kategori' },
        { key: 'order_index', label: 'Urutan', render: (v: any) => v || '-' },
      ]}
      formFields={[
        { key: 'name', label: 'Nama', required: true },
        { key: 'title', label: 'Jabatan', required: true },
        { key: 'category', label: 'Kategori', type: 'select', options: [
          { value: 'Struktural', label: 'Struktural' },
          { value: 'Produktif', label: 'Produktif' },
          { value: 'Normada', label: 'Normada' },
        ], required: true },
        { key: 'photo', label: 'Foto (Base64)', type: 'file', accept: 'image/*' },
        { key: 'description', label: 'Deskripsi', type: 'textarea' },
        { key: 'order_index', label: 'Urutan', type: 'number' },
        { key: 'slug', label: 'Slug URL' },
        { key: 'bio', label: 'Bio', type: 'textarea' },
        { key: 'education', label: 'Pendidikan', type: 'textarea' },
        { key: 'experience', label: 'Pengalaman', type: 'textarea' },
        { key: 'social_media', label: 'Media Sosial (JSON)' },
        { key: 'nip', label: 'NIP' },
      ]}
    />
  )
}

function CrudFacilities({ api }: { api: ReturnType<typeof useApi> }) {
  return (
    <CrudWrapper
      title="Sarana & Prasarana"
      api={api}
      getData={api.facilities.get}
      createData={api.facilities.create}
      updateData={api.facilities.update}
      deleteData={api.facilities.delete}
      columns={[
        { key: 'name', label: 'Nama' },
        { key: 'capacity', label: 'Kapasitas' },
        { key: 'order_index', label: 'Urutan', render: (v: any) => v || '-' },
      ]}
      formFields={[
        { key: 'name', label: 'Nama', required: true },
        { key: 'description', label: 'Deskripsi', type: 'textarea' },
        { key: 'image', label: 'Gambar (Base64)', type: 'file', accept: 'image/*' },
        { key: 'capacity', label: 'Kapasitas' },
        { key: 'order_index', label: 'Urutan', type: 'number' },
      ]}
    />
  )
}

function CrudKesiswaan({ api }: { api: ReturnType<typeof useApi> }) {
  const [activeTab, setActiveTab] = useState('extracurriculars')
  
  return (
    <div className="space-y-6">
      <div className="flex gap-2 border-b border-slate-200">
        {[
          { id: 'extracurriculars', label: 'Ekstrakurikuler' },
          { id: 'achievements', label: 'Prestasi' },
          { id: 'agendas', label: 'Agenda' },
          { id: 'creative_space', label: 'Ruang Kreatif' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${activeTab === tab.id ? 'bg-navy-900 text-white' : 'text-slate-500 hover:text-slate-700'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'extracurriculars' && (
        <CrudWrapper
          title="Ekstrakurikuler"
          api={api}
          getData={api.extracurriculars.get}
          createData={api.extracurriculars.create}
          updateData={api.extracurriculars.update}
          deleteData={api.extracurriculars.delete}
          columns={[
            { key: 'name', label: 'Nama' },
            { key: 'schedule', label: 'Jadwal' },
            { key: 'icon_name', label: 'Ikon' },
            { key: 'order_index', label: 'Urutan' },
          ]}
          formFields={[
            { key: 'name', label: 'Nama', required: true },
            { key: 'description', label: 'Deskripsi', type: 'textarea' },
            { key: 'schedule', label: 'Jadwal' },
            { key: 'icon_name', label: 'Nama Ikon (Lucide)' },
            { key: 'image', label: 'Gambar (Base64)', type: 'file', accept: 'image/*' },
            { key: 'order_index', label: 'Urutan', type: 'number' },
          ]}
        />
      )}

      {activeTab === 'achievements' && (
        <CrudWrapper
          title="Prestasi"
          api={api}
          getData={api.achievements.get}
          createData={api.achievements.create}
          updateData={api.achievements.update}
          deleteData={api.achievements.delete}
          columns={[
            { key: 'title', label: 'Judul' },
            { key: 'category', label: 'Kategori' },
            { key: 'year', label: 'Tahun' },
          ]}
          formFields={[
            { key: 'title', label: 'Judul', required: true },
            { key: 'category', label: 'Kategori', type: 'select', options: [
              { value: 'Akademik', label: 'Akademik' },
              { value: 'Non-Akademik', label: 'Non-Akademik' },
            ] },
            { key: 'year', label: 'Tahun', required: true },
            { key: 'description', label: 'Deskripsi', type: 'textarea' },
            { key: 'image', label: 'Gambar (Base64)', type: 'file', accept: 'image/*' },
          ]}
        />
      )}

      {activeTab === 'agendas' && (
        <CrudWrapper
          title="Agenda"
          api={api}
          getData={api.agendas.get}
          createData={api.agendas.create}
          updateData={api.agendas.update}
          deleteData={api.agendas.delete}
          columns={[
            { key: 'title', label: 'Judul' },
            { key: 'date', label: 'Tanggal' },
            { key: 'time', label: 'Waktu' },
            { key: 'location', label: 'Lokasi' },
            { key: 'order_index', label: 'Urutan' },
          ]}
          formFields={[
            { key: 'title', label: 'Judul', required: true },
            { key: 'date', label: 'Tanggal', required: true },
            { key: 'time', label: 'Waktu' },
            { key: 'location', label: 'Lokasi' },
            { key: 'description', label: 'Deskripsi', type: 'textarea' },
            { key: 'order_index', label: 'Urutan', type: 'number' },
          ]}
        />
      )}

      {activeTab === 'creative_space' && (
        <CrudWrapper
          title="Ruang Kreatif"
          api={api}
          getData={api.creativeSpace.get}
          createData={api.creativeSpace.create}
          updateData={api.creativeSpace.update}
          deleteData={api.creativeSpace.delete}
          columns={[
            { key: 'title', label: 'Judul' },
            { key: 'author', label: 'Penulis' },
            { key: 'category', label: 'Kategori' },
          ]}
          formFields={[
            { key: 'title', label: 'Judul', required: true },
            { key: 'author', label: 'Penulis' },
            { key: 'category', label: 'Kategori' },
            { key: 'description', label: 'Deskripsi', type: 'textarea' },
            { key: 'image', label: 'Gambar (Base64)', type: 'file', accept: 'image/*' },
          ]}
        />
      )}
    </div>
  )
}

function CrudPosts({ api }: { api: ReturnType<typeof useApi> }) {
  return (
    <CrudWrapper
      title="Berita & Agenda"
      api={api}
      getData={api.posts.get}
      createData={api.posts.create}
      updateData={api.posts.update}
      deleteData={api.posts.delete}
      columns={[
        { key: 'title', label: 'Judul' },
        { key: 'category', label: 'Kategori' },
        { key: 'slug', label: 'Slug' },
        { key: 'is_featured', label: 'Featured', render: (v: any) => v ? 'Ya' : 'Tidak' },
        { key: 'published_at', label: 'Tanggal Publish' },
      ]}
      formFields={[
        { key: 'title', label: 'Judul', required: true },
        { key: 'slug', label: 'Slug URL', required: true },
        { key: 'category', label: 'Kategori', type: 'select', options: [
          { value: 'PPDB', label: 'PPDB' },
          { value: 'Prestasi', label: 'Prestasi' },
          { value: 'Kegiatan', label: 'Kegiatan' },
          { value: 'Informasi', label: 'Informasi' },
        ], required: true },
        { key: 'excerpt', label: 'Ringkasan', type: 'textarea' },
        { key: 'content', label: 'Konten', type: 'textarea' },
        { key: 'image', label: 'Gambar (Base64)', type: 'file', accept: 'image/*' },
        { key: 'is_featured', label: 'Featured', type: 'select', options: [
          { value: 'true', label: 'Ya' },
          { value: 'false', label: 'Tidak' },
        ] },
        { key: 'published_at', label: 'Tanggal Publish', type: 'datetime-local' },
      ]}
    />
  )
}

function CrudGalleries({ api }: { api: ReturnType<typeof useApi> }) {
  return (
    <CrudWrapper
      title="Galeri Dokumentasi"
      api={api}
      getData={api.galleries.get}
      createData={api.galleries.create}
      updateData={api.galleries.update}
      deleteData={api.galleries.delete}
      columns={[
        { key: 'title', label: 'Judul' },
        { key: 'category', label: 'Kategori' },
        { key: 'order_index', label: 'Urutan' },
        { key: 'image_base64', label: 'Gambar', render: (v: any) => v ? <img src={v} alt="Preview" className="w-16 h-16 object-cover rounded" /> : '-' },
      ]}
      formFields={[
        { key: 'title', label: 'Judul', required: true },
        { key: 'category', label: 'Kategori', type: 'select', options: [
          { value: 'Akademik', label: 'Akademik' },
          { value: 'Fasilitas', label: 'Fasilitas' },
          { value: 'Aktivitas Siswa', label: 'Aktivitas Siswa' },
          { value: 'Kesiswaan', label: 'Kesiswaan' },
          { value: 'Lingkungan Sekolah', label: 'Lingkungan Sekolah' },
          { value: 'Kegiatan Belajar', label: 'Kegiatan Belajar' },
        ] },
        { key: 'image_base64', label: 'Gambar (Base64)', type: 'file', accept: 'image/*', required: true },
        { key: 'order_index', label: 'Urutan', type: 'number' },
      ]}
    />
  )
}

function CrudDocuments({ api }: { api: ReturnType<typeof useApi> }) {
  return (
    <CrudWrapper
      title="Dokumen & Unduhan"
      api={api}
      getData={api.documents.get}
      createData={api.documents.create}
      updateData={api.documents.update}
      deleteData={api.documents.delete}
      columns={[
        { key: 'title', label: 'Judul' },
        { key: 'file_size', label: 'Ukuran' },
        { key: 'file_name', label: 'Nama File' },
        { key: 'file_type', label: 'Tipe File' },
        { key: 'download_count', label: 'Download', render: (v: any) => v || 0 },
      ]}
      formFields={[
        { key: 'title', label: 'Judul', required: true },
        { key: 'file_size', label: 'Ukuran File' },
        { key: 'file_name', label: 'Nama File', required: true },
        { key: 'file_type', label: 'Tipe File (MIME)' },
        { key: 'file_base64', label: 'File (Base64)', type: 'file', accept: '.pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png', required: true },
      ]}
    />
  )
}

function CrudTestimonials({ api }: { api: ReturnType<typeof useApi> }) {
  return (
    <CrudWrapper
      title="Manajemen Testimoni"
      api={api}
      getData={api.testimonials.get}
      createData={api.testimonials.create}
      updateData={api.testimonials.update}
      deleteData={api.testimonials.delete}
      columns={[
        { key: 'name', label: 'Nama' },
        { key: 'role', label: 'Peran' },
        { key: 'rating', label: 'Rating', render: (v: any) => '★'.repeat(v || 0) },
        { key: 'is_featured', label: 'Featured', render: (v: any) => v ? 'Ya' : 'Tidak' },
      ]}
      formFields={[
        { key: 'name', label: 'Nama', required: true },
        { key: 'role', label: 'Peran', required: true },
        { key: 'content', label: 'Konten', type: 'textarea', required: true },
        { key: 'photo', label: 'Foto (Base64)', type: 'file', accept: 'image/*' },
        { key: 'rating', label: 'Rating (1-5)', type: 'number', min: 1, max: 5 },
        { key: 'is_featured', label: 'Featured', type: 'select', options: [
          { value: 'true', label: 'Ya' },
          { value: 'false', label: 'Tidak' },
        ] },
      ]}
    />
  )
}

function AdminAccountSettings({ api }: { api: ReturnType<typeof useApi> }) {
  const [email, setEmail] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [avatarUploading, setAvatarUploading] = useState(false)

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-lg font-bold text-slate-900">Profil & Ganti Password</h2>
      
      {/* Avatar Section */}
      <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">Foto Profil</h3>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-amber-100 flex items-center justify-center overflow-hidden border border-amber-200">
            {avatarUrl ? (
              <Image src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl font-bold text-amber-700">A</span>
            )}
          </div>
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) {
                  setAvatarFile(file)
                  const reader = new FileReader()
                  reader.onload = () => setAvatarUrl(reader.result as string)
                  reader.readAsDataURL(file)
                }
              }}
              className="mb-2"
            />
            <button
              onClick={async () => {
                if (!avatarFile) return
                setAvatarUploading(true)
                try {
                  // Update avatar via school profile
                  await api.schoolProfile.update({ principal_photo: avatarUrl })
                  showToast('Foto profil berhasil diperbarui', 'success')
                } catch {
                  showToast('Gagal memperbarui foto', 'error')
                } finally {
                  setAvatarUploading(false)
                }
              }}
              disabled={avatarUploading || !avatarFile}
              className="px-4 py-2 bg-navy-900 text-white text-sm font-medium rounded-lg hover:bg-navy-800 disabled:opacity-50 transition-colors"
            >
              {avatarUploading ? 'Menyimpan...' : 'Simpan Foto'}
            </button>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">Ganti Password</h3>
        <form className="space-y-4" onSubmit={async (e) => {
          e.preventDefault()
          if (newPassword !== confirmPassword) {
            showToast('Password tidak cocok', 'error')
            return
          }
          if (newPassword.length < 6) {
            showToast('Password minimal 6 karakter', 'error')
            return
          }
          setLoading(true)
          try {
            await fetch('/api/auth/me', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ password: newPassword })
            })
            showToast('Password berhasil diubah', 'success')
            setNewPassword('')
            setConfirmPassword('')
          } catch {
            showToast('Gagal mengubah password', 'error')
          } finally {
            setLoading(false)
          }
        }}>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password Baru</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-slate-300 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              placeholder="••••••••"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Konfirmasi Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1 w-full px-4 py-2 border border-slate-300 rounded-lg focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full px-4 py-2 bg-navy-900 text-white font-medium rounded-lg hover:bg-navy-800 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Menyimpan...' : 'Ganti Password'}
          </button>
        </form>
      </div>
    </div>
  )
}