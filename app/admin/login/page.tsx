'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { supabase } from '../../../lib/supabase'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const router = useRouter()

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setError(error.message)
        showToast('Registrasi gagal: ' + error.message, 'error')
      } else {
        showToast('Registrasi berhasil! Silakan login.', 'success')
        setIsSignUp(false)
        setEmail('')
        setPassword('')
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError(error.message)
        showToast('Login gagal: ' + error.message, 'error')
      } else {
        showToast('Login berhasil! Selamat datang.', 'success')
        router.push('/admin/dashboard')
      }
    }
    setLoading(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 px-4">
      <div className="w-full max-w-md space-y-8 rounded-2xl bg-white/95 p-8 shadow-2xl backdrop-blur-sm border border-gold-500/20">
        <div className="text-center">
          <Image 
            src="/logo/logo-smks-muara-indonesia-removebg-preview.png" 
            alt="SMKS Muara Indonesia Logo"
            width={80}
            height={80}
            className="mx-auto mb-4"
          />
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">Admin SMKS Muara Indonesia</h2>
          <p className="mt-2 text-sm text-slate-600">{isSignUp ? 'Daftar Akun Admin Baru' : 'Masuk untuk mengelola dashboard website'}</p>
        </div>
        {error && (
          <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/></svg>
            {error}
          </div>
        )}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-xs font-semibold text-white animate-bounce bg-slate-900 border border-slate-700">
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-amber-500" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-500" />}
            {toast.type === 'info' && <AlertCircle className="w-5 h-5 text-sky-500" />}
            <span>{toast.message}</span>
          </div>
        )}
        <form className="mt-8 space-y-6" onSubmit={handleAuth}>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-3 shadow-sm focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 text-slate-900 placeholder-slate-400"
              placeholder="admin@muaraindonesia.sch.id"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 px-4 py-3 shadow-sm focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 text-slate-900 placeholder-slate-400"
              placeholder="••••••••"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center rounded-lg border border-transparent bg-navy-900 px-4 py-3 text-sm font-medium text-white shadow-sm hover:bg-navy-800 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              ) : (isSignUp ? 'Daftar Akun' : 'Masuk Dashboard')}
            </button>
          </div>
          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-gold-600 hover:underline font-medium"
            >
              {isSignUp ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Buat akun baru'}
            </button>
          </div>
        </form>
        <div className="mt-6 text-center text-xs text-slate-400">
          <p>SMKS Muara Indonesia Jakarta &copy; 2026</p>
        </div>
      </div>
    </div>
  )
}