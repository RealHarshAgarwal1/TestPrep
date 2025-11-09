import React from 'react'
import { createContext, useContext, useState, useEffect } from "react"
import authService from '../services/authService'

const AuthContext = createContext(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used in provider!!!")
  }
  return context;
}


export const AuthProvider = ({ children }) => {

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loading, setLoading] = useState(true)
  const [userData, setUserData] = useState(null)

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUserData(null)
    setIsLoggedIn(false)
  }

  const fetchUserProfile = async () => {
    try {
      const response = await authService.fetchUserProfile()
      if(response?.success){
        setUserData(response?.data?.user)
        localStorage.setItem("user", JSON.stringify(response?.data?.user))
        setIsLoggedIn(true)
        setLoading(false)
        return {success: true}
      }
      setLoading(false)
      return {success: false}
    } catch (error) {
      logout()
      setLoading(false)
      return {
        success: false,
        error: error.response?.data?.error || "User Data fetching failed !!!"
      }
    }
  }

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password)
      if(response?.success){
        localStorage.setItem("token", response.data.token)
        await fetchUserProfile()
        return {success: true}
      }
      return {success: false, error: response?.error || "Login failed"}
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "login failed !!!"
      }
    }
  }

  const register = async (name, email, password) => {
    try {
      const response = await authService.register(name, email, password)
      if(response?.success){
        localStorage.setItem("token", response.data.token)
        await fetchUserProfile()
        return {success: true}
      }
      return {success: false, error: response?.error || "Registration failed"}
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || "Registration failed !!!"
      }
    }
  }

  // Initialize auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem("token")
      if (token) {
        // Try to fetch user profile if token exists
        await fetchUserProfile()
      } else {
        setLoading(false)
      }
    }
    initAuth()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const value = {
    isLoggedIn,
    loading,
    userData,
    login,
    register,
    logout,
    fetchUserProfile
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
