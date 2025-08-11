import { createContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['x-auth-token'] = token
      getUserData()
    } else {
      delete axios.defaults.headers.common['x-auth-token']
    }
  }, [token])

  const getUserData = async () => {
    try {
      const res = await axios.get('/api/auth/user')
      setUser(res.data)
    } catch (err) {
      logout()
    }
  }

  const register = async (formData) => {
    const res = await axios.post('/api/auth/register', formData)
    setToken(res.data.token)
    localStorage.setItem('token', res.data.token)
  }

  const login = async (formData) => {
    const res = await axios.post('/api/auth/login', formData)
    setToken(res.data.token)
    localStorage.setItem('token', res.data.token)
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['x-auth-token']
  }

  return (
    <AuthContext.Provider value={{ user, token, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext