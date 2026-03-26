import type { FormEvent } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../Hooks/useAuth'
import Input from '../../components/ui/Input'

export default function ResetPassword() {
 const [email, setEmail] = useState('')
 const [sentOnce, setSentOnce] = useState(false)
 const [cooldown, setCooldown] = useState(0)
 const { resetPassword, loading, error, successMessage, clearError } = useAuth()

 useEffect(() => {
  if (cooldown <= 0) return
  const timer = window.setInterval(() => {
   setCooldown((prev) => (prev > 0 ? prev - 1 : 0))
  }, 1000)
  return () => window.clearInterval(timer)
 }, [cooldown])

 const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  const sent = await resetPassword(email)
  if (sent) {
   setSentOnce(true)
   setCooldown(30)
  }
 }

 return (
  <section className="flex min-h-screen items-start justify-center bg-linear-to-r from-secondary via-[#f4effd] to-[#F9FAFB] px-4 py-10 sm:items-center">
   <div className="w-full max-w-190 rounded-2xl bg-white px-6 py-10 shadow-sm sm:px-14">
    <div className="mx-auto w-full max-w-90">
     <h1 className="text-2xl font-semibold text-[#111111]">Reset your password</h1>
     <p className="mt-1 text-sm text-[#71717a]">
      Enter your email and we will send you a reset link.
     </p>

     <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <Input
       id="resetEmail"
       type="email"
       label="Enter email"
       placeholder="Enter your email address"
       value={email}
       onChange={(event) => {
        setEmail(event.target.value)
        clearError()
       }}
      />

      {error ? (
       <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
        {error}
       </p>
      ) : null}

      {successMessage ? (
       <p
        className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700"
        role="status"
       >
        {successMessage}
       </p>
      ) : null}

      <button
       type="submit"
       disabled={loading}
       className="mt-6 w-full rounded-md bg-button px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5b21b6]"
      >
       {loading ? 'Sending link...' : 'Send reset link'}
      </button>

      {sentOnce ? (
       <button
        type="button"
        disabled={loading || cooldown > 0}
        onClick={async () => {
         const sent = await resetPassword(email)
         if (sent) {
          setCooldown(30)
         }
        }}
        className="w-full rounded-md border border-[#d4d4d8] px-4 py-2.5 text-sm font-medium text-[#27272a] transition hover:bg-[#fafafa] disabled:cursor-not-allowed disabled:opacity-60"
       >
        {cooldown > 0 ? `Resend link in ${cooldown}s` : 'Resend link'}
       </button>
      ) : null}
     </form>

     <p className="mt-4 text-center text-sm text-[#27272a]">
      Back to{' '}
      <Link to="/login" className="font-medium text-[#6d28d9] hover:underline">
       Login
      </Link>
     </p>
    </div>
   </div>
  </section>
 )
}
