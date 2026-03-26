import { Eye, EyeOff } from 'lucide-react'
import type { FormEvent } from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input'
import { useAuth } from '../../Hooks/useAuth'

export default function Signup() {
 const [showPassword, setShowPassword] = useState(false)
 const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
 const [confirmPassword, setConfirmPassword] = useState('')
 const [localError, setLocalError] = useState<string | null>(null)
 const navigate = useNavigate()
 const { signup, loginWithGoogle, loading, error, clearError } = useAuth()

 const handleSignupSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  if (password !== confirmPassword) {
   setLocalError('Passwords do not match.')
   return
  }
  setLocalError(null)
  const result = await signup(email, password)
  if (result) {
   navigate('/profile/setup')
  }
 }

 return (
  <section className="flex min-h-screen items-start justify-center bg-linear-to-r from-secondary via-[#f4effd] to-[#F9FAFB] px-4 py-10 sm:items-center">
   <div className="w-full max-w-190 rounded-2xl bg-white px-6 py-10 shadow-sm sm:px-14">
    <div className="mx-auto w-full max-w-90">
     <h1 className="text-2xl font-semibold text-[#111111]">Create your study space</h1>
     <p className="mt-1 text-sm text-[#71717a]">Plan your studies, get AI help, and stay organize in one place </p>



     <div className="mt-6 space-y-3">
      <button
       type="button"
       onClick={async () => {
        const result = await loginWithGoogle()
        if (result) {
         navigate('/profile/setup')
        }
       }}
       disabled={loading}
       className="flex w-full items-center justify-center gap-3 rounded-md border border-[#d4d4d8] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] transition hover:bg-[#fafafa]"
      >
       <img
        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
        alt="Google logo"
        className="h-5 w-5"
       />
       Continue with Google
      </button>
      <button
       type="button"
       onClick={async () => {
        const result = await loginWithGoogle()
        if (result) {
         navigate('/profile/setup')
        }
       }}
       disabled={loading}
       className="flex w-full items-center justify-center gap-3 rounded-md border border-[#d4d4d8] bg-white px-4 py-2.5 text-sm font-medium text-[#111111] transition hover:bg-[#fafafa]"
      >
       <img
        src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
        alt="Google logo"
        className="h-5 w-5"
       />
       Continue with Google
      </button>
     </div>

     <div className="mt-8 flex items-center gap-3 text-xs text-[#9ca3af]">
      <span className="h-px flex-1 bg-[#d4d4d8]" />
      <span>or continue with</span>
      <span className="h-px flex-1 bg-[#d4d4d8]" />
     </div>

     <form className="mt-6 space-y-4" onSubmit={handleSignupSubmit}>
      <Input
       id="email"
       type="email"
       label="Enter email"
       placeholder="Enter your email address"
       value={email}
       onChange={(event) => {
        setEmail(event.target.value)
        clearError()
        setLocalError(null)
       }}
      />

      <Input
       id="password"
       type={showPassword ? 'text' : 'password'}
       label="Enter password"
       placeholder="Enter your password"
       value={password}
       onChange={(event) => {
        setPassword(event.target.value)
        clearError()
        setLocalError(null)
       }}
       endAdornment={
        <button
         type="button"
         onClick={() => setShowPassword((prev) => !prev)}
         className="text-[#71717a]"
         aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
         {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
       }
      />

      <Input
       id="confirmPassword"
       type={showPassword ? 'text' : 'password'}
       label="Confirm password"
       placeholder="Confirm your password"
       value={confirmPassword}
       onChange={(event) => {
        setConfirmPassword(event.target.value)
        clearError()
        setLocalError(null)
       }}
       endAdornment={
        <button
         type="button"
         onClick={() => setShowPassword((prev) => !prev)}
         className="text-[#71717a]"
         aria-label={showPassword ? 'Hide password' : 'Show password'}
        >
         {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
       }
      />



      {localError ? (
       <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
        {localError}
       </p>
      ) : null}

      {error ? (
       <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
        {error}
       </p>
      ) : null}

      <button
       type="submit"
       disabled={loading}
       className="mt-6 w-full rounded-md bg-button px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5b21b6]"
      >
       {loading ? 'Creating account...' : 'Signup'}
      </button>
     </form>

     <p className="mt-4 text-center text-sm text-[#27272a]">
      Already have an account ?{' '}
      <Link to="/login" className="font-medium text-[#6d28d9] hover:underline">
       Login
      </Link>
     </p>
    </div>
   </div>
  </section>
 )
}
