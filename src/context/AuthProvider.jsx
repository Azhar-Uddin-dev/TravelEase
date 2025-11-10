

import { createContext, useContext, useEffect, useState } from 'react'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth'
import { auth, googleProvider } from '../firebase/firebase.config'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

// 🔸 Helper function for cleaner error messages
const handleAuthError = (error) => {
  const code = error.code
  if (code === 'auth/user-not-found') toast.error('No account found with this email.')
  else if (code === 'auth/wrong-password') toast.error('Incorrect password. Try again!')
  else if (code === 'auth/email-already-in-use') toast.error('Email already registered.')
  else toast.error('Something went wrong. Please try again.')
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  // 🔹 LOGIN
  const login = async (email, password) => {
    setLoading(true)
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      setUser(userCredential.user)
      toast.success('Login successful!')
      return userCredential.user
    } catch (error) {
      handleAuthError(error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // 🔹 REGISTER
  const register = async (name, email, photoURL, password) => {
    setLoading(true)
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(userCredential.user, {
        displayName: name,
        photoURL: photoURL || userCredential.user.photoURL
      })
      setUser({ ...userCredential.user, displayName: name, photoURL })
      toast.success('Account created successfully!')
      return userCredential.user
    } catch (error) {
      handleAuthError(error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // 🔹 GOOGLE LOGIN
  const googleLogin = async () => {
    setLoading(true)
    try {
      const result = await signInWithPopup(auth, googleProvider)
      setUser(result.user)
      toast.success('Logged in with Google!')
      return result.user
    } catch (error) {
      handleAuthError(error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // 🔹 LOGOUT
  const logout = async () => {
    setLoading(true)
    try {
      await signOut(auth)
      setUser(null)
      toast.success('Logged out successfully!')
    } catch (error) {
      toast.error('Failed to logout.')
    } finally {
      setLoading(false)
    }
  }

  const value = { user, loading, login, register, googleLogin, logout }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
