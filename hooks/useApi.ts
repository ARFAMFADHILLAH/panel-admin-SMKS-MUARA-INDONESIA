'use client'

import { useCallback, useMemo } from 'react'

const API_BASE = '/api/admin'

export function useApi() {
  const request = useCallback(async (endpoint: string, options: RequestInit = {}) => {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    })
    
    if (!res.ok) {
      const error = await res.json().catch(() => ({ error: 'Request failed' }))
      throw new Error(error.error || 'Request failed')
    }
    
    return res.json()
  }, [])

  // Generic CRUD
  const get = useCallback((endpoint: string) => request(endpoint, { method: 'GET' }), [request])
  const post = useCallback((endpoint: string, data: any) => request(endpoint, { method: 'POST', body: JSON.stringify(data) }), [request])
  const put = useCallback((endpoint: string, data: any) => request(endpoint, { method: 'PUT', body: JSON.stringify(data) }), [request])
  const del = useCallback((endpoint: string, id: string) => request(`${endpoint}?id=${id}`, { method: 'DELETE' }), [request])

  // Specific endpoints - memoized with useCallback for stable references
  const stats = useMemo(() => ({
    get: () => get('/stats'),
  }), [get])

  const schoolProfile = useMemo(() => ({
    get: () => get('/school-profiles'),
    update: (data: any) => put('/school-profiles', data),
  }), [get, put])

  const teachers = useMemo(() => ({
    get: () => get('/teachers'),
    create: (data: any) => post('/teachers', data),
    update: (data: any) => put('/teachers', data),
    delete: (id: string) => del('/teachers', id),
  }), [get, post, put, del])

  const facilities = useMemo(() => ({
    get: () => get('/facilities'),
    create: (data: any) => post('/facilities', data),
    update: (data: any) => put('/facilities', data),
    delete: (id: string) => del('/facilities', id),
  }), [get, post, put, del])

  const posts = useMemo(() => ({
    get: () => get('/posts'),
    create: (data: any) => post('/posts', data),
    update: (data: any) => put('/posts', data),
    delete: (id: string) => del('/posts', id),
  }), [get, post, put, del])

  const galleries = useMemo(() => ({
    get: () => get('/galleries'),
    create: (data: any) => post('/galleries', data),
    update: (data: any) => put('/galleries', data),
    delete: (id: string) => del('/galleries', id),
  }), [get, post, put, del])

  const documents = useMemo(() => ({
    get: () => get('/documents'),
    create: (data: any) => post('/documents', data),
    update: (data: any) => put('/documents', data),
    delete: (id: string) => del('/documents', id),
  }), [get, post, put, del])

  const extracurriculars = useMemo(() => ({
    get: () => get('/extracurriculars'),
    create: (data: any) => post('/extracurriculars', data),
    update: (data: any) => put('/extracurriculars', data),
    delete: (id: string) => del('/extracurriculars', id),
  }), [get, post, put, del])

  const achievements = useMemo(() => ({
    get: () => get('/achievements'),
    create: (data: any) => post('/achievements', data),
    update: (data: any) => put('/achievements', data),
    delete: (id: string) => del('/achievements', id),
  }), [get, post, put, del])

  const agendas = useMemo(() => ({
    get: () => get('/agendas'),
    create: (data: any) => post('/agendas', data),
    update: (data: any) => put('/agendas', data),
    delete: (id: string) => del('/agendas', id),
  }), [get, post, put, del])

  const creativeSpace = useMemo(() => ({
    get: () => get('/creative-space'),
    create: (data: any) => post('/creative-space', data),
    update: (data: any) => put('/creative-space', data),
    delete: (id: string) => del('/creative-space', id),
  }), [get, post, put, del])

  const testimonials = useMemo(() => ({
    get: () => get('/testimonials'),
    create: (data: any) => post('/testimonials', data),
    update: (data: any) => put('/testimonials', data),
    delete: (id: string) => del('/testimonials', id),
  }), [get, post, put, del])

  // Auth
  const auth = useMemo(() => ({
    getMe: async () => {
      const res = await fetch('/api/auth/me')
      if (!res.ok) return null
      return res.json()
    },
    logout: async () => {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      return res.ok
    },
  }), [])

  return {
    stats,
    schoolProfile,
    teachers,
    facilities,
    posts,
    galleries,
    documents,
    extracurriculars,
    achievements,
    agendas,
    creativeSpace,
    testimonials,
    auth,
  }
}