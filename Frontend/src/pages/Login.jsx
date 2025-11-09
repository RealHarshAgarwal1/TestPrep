import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Login = () => {
  const { isLoggedIn } = useAuth()
  
  // Redirect to dashboard if already logged in
  if (isLoggedIn) {
    return <Navigate to="/dashboard" replace />
  }
  
  return (
    <div>Login</div>
  )
}

export default Login