'use client'

import { useCallback } from 'react'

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

  // Specific endpoints
  const stats = {
    get: () => get('/stats'),
  }

  const schoolProfile = {
    get: () => get('/school-profiles'),
    update: (data: any) => put('/school-profiles', data),
  }

  const teachers = {
    get: () => get('/teachers'),
    create: (data: any) => post('/teachers', data),
    update: (data: any) => put('/teachers', data),
    delete: (id: string) => del('/teachers', id),
  }

  const facilities = {
    get: () => get('/facilities'),
    create: (data: any) => post('/facilities', data),
    update: (data: any) => put('/facilities', data),
    delete: (id: string) => del('/facilities', id),
  }

  const posts = {
    get: () => get('/posts'),
    create: (data: any) => post('/posts', data),
    update: (data: any) => put('/posts', data),
    delete: (id: string) => del('/posts', id),
  }

  const galleries = {
    get: () => get('/galleries'),
    create: (data: any) => post('/galleries', data),
    update: (data: any) => put('/galleries', data),
    delete: (id: string) => del('/galleries', id),
  }

  const documents = {
    get: () => get('/documents'),
    create: (data: any) => post('/documents', data),
    update: (data: any) => put('/documents', data),
    delete: (id: string) => del('/documents', id),
  }

  const extracurriculars = {
    get: () => get('/extracurriculars'),
    create: (data: any) => post('/extracurriculars', data),
    update: (data: any) => put('/extracurriculars', data),
    delete: (id: string) => del('/extracurriculars', id),
  }

  const achievements = {
    get: () => get('/achievements'),
    create: (data: any) => post('/achievements', data),
    update: (data: any) => put('/achievements', data),
    delete: (id: string) => del('/achievements', id),
  }

  const agendas = {
    get: () => get('/agendas'),
    create: (data: any) => post('/agendas', data),
    update: (data: any) => put('/agendas', data),
    delete: (id: string) => del('/agendas', id),
  }

  const creativeSpace = {
    get: () => get('/creative-space'),
    create: (data: any) => post('/creative-space', data),
    update: (data: any) => put('/creative-space', data),
    delete: (id: string) => del('/creative-space', id),
  }

  const testimonials = {
    get: () => get('/testimonials'),
    create: (data: any) => post('/testimonials', data),
    update: (data: any) => put('/testimonials', data),
    delete: (id: string) => del('/testimonials', id),
  }

  // Auth
  const auth = {
    getMe: async () => {
      const res = await fetch('/api/auth/me')
      if (!res.ok) return null
      return res.json()
    },
    logout: async () => {
      const res = await fetch('/api/auth/logout', { method: 'POST' })
      return res.ok
    },
  }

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