import React, { createContext, useContext, useState, useEffect } from 'react'
import { initializeApp } from 'firebase/app'
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import firebaseConfig from '../firebase/firebaseConfig'

// initialize firebase (will not throw if config placeholders are used)
try {
  initializeApp(firebaseConfig)
} catch(e){}

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('sg_user'))
    } catch { return null }
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    localStorage.setItem('sg_user', JSON.stringify(user))
  }, [user])

  async function signup({ email, password }) {
    setLoading(true)
    try {
      // If firebase config present, this will create a user there.
      const auth = getAuth()
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      setUser({ email: cred.user.email })
      setLoading(false)
      return cred.user
    } catch (err) {
      // fallback mock signup
      setUser({ email })
      setLoading(false)
      return { email }
    }
  }

  async function login({ email, password }) {
    setLoading(true)
    try {
      const auth = getAuth()
      const cred = await signInWithEmailAndPassword(auth, email, password)
      setUser({ email: cred.user.email })
      setLoading(false)
      return cred.user
    } catch (err) {
      setUser({ email })
      setLoading(false)
      return { email }
    }
  }

  function logout() {
    try {
      const auth = getAuth()
      signOut(auth)
    } catch(e){}
    setUser(null)
    localStorage.removeItem('sg_user')
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
