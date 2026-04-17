import { createContext, useContext, useState } from 'react'
import { DEMO_PROFILE } from '../data/demoData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(false)

  function loginAsDemo() {
    setUser({ id: DEMO_PROFILE.id, email: DEMO_PROFILE.email })
    setProfile({ ...DEMO_PROFILE })
  }

  function signUp(email, password, username) {
    const newProfile = {
      ...DEMO_PROFILE,
      id: 'user-' + Date.now(),
      username,
      email,
      xp: 0,
      level: 1,
      streak: 0,
      longest_streak: 0,
    }
    setUser({ id: newProfile.id, email })
    setProfile(newProfile)
    return { error: null }
  }

  function signIn(email, password) {
    loginAsDemo()
    return { error: null }
  }

  function signOut() {
    setUser(null)
    setProfile(null)
  }

  function updateProfile(updates) {
    setProfile(prev => prev ? { ...prev, ...updates } : null)
  }

  return (
    <AuthContext.Provider value={{
      user, profile, loading,
      signUp, signIn, signOut, loginAsDemo,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
