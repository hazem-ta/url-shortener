import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

const API_URL = import.meta.env.VITE_API_URL || ''

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const logout = (shouldRedirect = true) => {
    localStorage.removeItem('token')
    setUser(null)
    if (shouldRedirect && window.location.pathname !== '/login') {
      window.location.href = '/login'
    }
  }

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      fetch(`${API_URL}/api/auth/me`, {
        headers: { 'x-auth-token': token }
      })
        .then(async res => {
          if (res.status === 401) {
            logout(false)
            return null
          }
          return res.json()
        })
        .then(data => {
          if (data && data._id) {
            setUser(data)
          } else {
            localStorage.removeItem('token')
          }
        })
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const apiFetch = async (url, options = {}) => {
    const token = localStorage.getItem('token')
    const res = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'x-auth-token': token }),
        ...options.headers
      }
    })
    const data = await res.json()
    if (res.status === 401) {
      logout()
      throw new Error('Session expired')
    }
    if (!res.ok) {
      const error = data.error || data.errors?.[0]?.msg || 'An error occurred'
      throw new Error(error)
    }
    return data
  }

  const login = async (email, password) => {
    const data = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    })
    localStorage.setItem('token', data.token)
    setUser({ ...data.user, _id: data.user.id })
    return data
  }

  const register = async (username, email, password) => {
    const data = await apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    })
    localStorage.setItem('token', data.token)
    setUser({ ...data.user, _id: data.user.id })
    return data
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, apiFetch, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
