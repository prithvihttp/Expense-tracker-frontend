import { createContext, useContext, useEffect, useState } from 'react'
import axiosClient from '../api/axiosClient.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const email = localStorage.getItem('email')
    const name = localStorage.getItem('name')
    if (token && email) {
      setUser({ token, email, name })
    }
  }, [])

  const login = async (email, password) => {
    const res = await axiosClient.post('/auth/login', { email, password })
    const { token, email: userEmail, name } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('email', userEmail)
    localStorage.setItem('name', name)
    setUser({ token, email: userEmail, name })
    return res.data
  }

  const signup = async (name, email, password) => {
    await axiosClient.post('/auth/signup', { name, email, password })
  }

  const logout = () => {
    localStorage.clear()
    setUser(null)
  }

  const setToken = (token) => {
    // Decode JWT to get user info (simple base64 decode)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      const email = payload.sub || payload.email
      const name = payload.name || email.split('@')[0]
      
      localStorage.setItem('token', token)
      localStorage.setItem('email', email)
      localStorage.setItem('name', name)
      setUser({ token, email, name })
    } catch (error) {
      console.error('Failed to decode token:', error)
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, setToken }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
