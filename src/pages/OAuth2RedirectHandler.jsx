import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'

const OAuth2RedirectHandler = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setToken } = useAuth()

  useEffect(() => {
    const token = searchParams.get('token')
    const error = searchParams.get('error')

    if (token) {
      localStorage.setItem('token', token)
      setToken(token)
      toast.success('Logged in with Google successfully!')
      navigate('/dashboard')
    } else if (error) {
      toast.error('OAuth2 authentication failed')
      navigate('/login')
    } else {
      toast.error('No token received')
      navigate('/login')
    }
  }, [searchParams, navigate, setToken])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        <p className="mt-4 text-slate-300">Processing authentication...</p>
      </div>
    </div>
  )
}

export default OAuth2RedirectHandler
