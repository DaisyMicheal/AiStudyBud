import { useCallback, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type AuthError,
  type UserCredential,
} from 'firebase/auth'
import { auth, googleProvider } from '../firebase'

type AuthResult = UserCredential | null

export function useAuth() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  //  Error Message for login and signup
  const mapAuthError = (err: AuthError | null): string => {
    switch (err?.code) {
      case 'auth/invalid-email':
        return 'Incorrect email format.'
      case 'auth/missing-email':
        return 'Email is required.'
      case 'auth/missing-password':
        return 'Password is required.'
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Email or password does not exist.'
      case 'auth/email-already-in-use':
        return 'This email is already in use.'
      case 'auth/weak-password':
        return 'Password should be at least 6 characters.'
      case 'auth/too-many-requests':
        return 'Too many attempts. Please try again later.'
      default:
        return 'Authentication failed. Please try again.'
    }
  }

  const setAuthError = (err: unknown) => {
    const authError = err as AuthError | null
    setError(mapAuthError(authError))
    setSuccessMessage(null)
  }

  const clearError = useCallback(() => {
    setError(null)
    setSuccessMessage(null)
  }, [])

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      setLoading(true)
      setError(null)
      setSuccessMessage(null)
      return await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      setAuthError(err)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const signup = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    try {
      setLoading(true)
      setError(null)
      setSuccessMessage(null)
      return await createUserWithEmailAndPassword(auth, email, password)
    } catch (err) {
      setAuthError(err)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const loginWithGoogle = useCallback(async (): Promise<AuthResult> => {
    try {
      setLoading(true)
      setError(null)
      setSuccessMessage(null)
      return await signInWithPopup(auth, googleProvider)
    } catch (err) {
      setAuthError(err)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      setSuccessMessage(null)
      await signOut(auth)
    } catch (err) {
      setAuthError(err)
    } finally {
      setLoading(false)
    }
  }, [])

  const resetPassword = useCallback(async (email: string) => {
    try {
      setLoading(true)
      setError(null)
      setSuccessMessage(null)
      await sendPasswordResetEmail(auth, email)
      setSuccessMessage('Password reset email sent. Check your inbox.')
      return true
    } catch (err) {
      setAuthError(err)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  return {
    loading,
    error,
    successMessage,
    clearError,
    login,
    signup,
    loginWithGoogle,
    resetPassword,
    logout,
  }
}
