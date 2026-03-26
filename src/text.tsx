import {
  ArrowLeft,
  Camera,
  UserRound,
} from 'lucide-react'
import type { ChangeEvent, ComponentType } from 'react'
import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../../components/ui/Input'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { auth, db, storage } from '../../firebase'

function OptionCard({
  title,
  subtitle,
  selected,
  onClick,
  icon: Icon,
}: {
  title: string
  subtitle: string
  selected: boolean
  onClick: () => void
  icon: ComponentType<{ className?: string }>
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-md border px-3 py-3 text-left transition ${selected
        ? 'border-button bg-[#faf7ff]'
        : 'border-[#d4d4d8] bg-white hover:border-[#c4c4c8]'
        }`}
    >
      <Icon className="h-4 w-4 shrink-0 text-[#52525b]" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-[#111111]">{title}</p>
        <p className="truncate text-[10px] text-[#71717a]">{subtitle}</p>
      </div>
      <span
        className={`h-3 w-3 rounded-full border ${selected ? 'border-button bg-button' : 'border-[#d4d4d8]'
          }`}
      />
    </button>
  )
}

export default function SetupProfile() {
  const [step, setStep] = useState(1)
  const [selectedLevel, setSelectedLevel] = useState('')
  const [selectedFocus, setSelectedFocus] = useState('')
  const [fullName, setFullName] = useState('')
  const [selectedAvatar, setSelectedAvatar] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

// setup step 
  const progress = useMemo(() => `${(step / 3) * 100}%`, [step])

  const canContinue =
    (step === 1 && !!selectedLevel) ||
    (step === 2 && !!selectedFocus) ||
    (step === 3 && fullName.trim().length > 0)

  const handleContinue = () => {
    if (!canContinue) return
    if (step < 3) {
      setStep((prev) => prev + 1)
      return
    }
    const user = auth.currentUser
    if (!user){
      navigate('/login')
      return
    }

    let uploadedImageUrl = ''
    if (selectedFile) {
      const fileRef = ref(storage, `user/${user.uid}/ profile-${Date.now()}`)
    }


    saveStoredProfile({
      fullName: fullName.trim(),
      avatarUrl: selectedAvatar || '',
      level: selectedLevel,
      focus: selectedFocus,
    })
    navigate('/dashboard')
  }
// handle back arrow 
  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1)
    }
  }

  const handleAvatarUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedAvatar(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <section className="flex min-h-screen items-start justify-center bg-linear-to-r from-secondary via-[#f4effd] to-[#F9FAFB] px-4 py-10 sm:items-center">
      <div className="w-full max-w-190 rounded-2xl bg-white px-6 py-10 shadow-sm sm:px-14">
        <div className="mx-auto w-full max-w-90">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 1}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d4d4d8] text-[#52525b] transition hover:bg-[#f4f4f5] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Go back"
            >
              <ArrowLeft size={16} />
            </button>
            <div className="h-1.5 w-full rounded-full bg-[#e4e4e7]">
              <div
                className="h-full rounded-full bg-button transition-all duration-300"
                style={{ width: progress }}
              />
            </div>
          </div>



          {step === 1 && (
            <div className="mt-14">
              <h1 className="text-center text-2xl font-semibold text-[#111111]">
                What level are you studying at ?
              </h1>
              <p className="mt-1 text-center text-xs text-[#71717a]">
                This helps customize your experience
              </p>

              <div className="mt-12 space-y-5">
                {studyLevels.map((level) => (
                  <OptionCard
                    key={level.id}
                    title={level.title}
                    subtitle={level.subtitle}
                    selected={selectedLevel === level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    icon={level.icon}
                  />
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="mt-14">
              <h1 className="text-center text-2xl font-semibold text-[#111111]">
                What&apos;s your main focus
              </h1>
              <p className="mt-1 text-center text-xs text-[#71717a]">
                This helps customize your experience
              </p>

              <div className="mt-10 space-y-3">
                {focusAreas.map((focus) => (
                  <OptionCard
                    key={focus.id}
                    title={focus.title}
                    subtitle={focus.subtitle}
                    selected={selectedFocus === focus.id}
                    onClick={() => setSelectedFocus(focus.id)}
                    icon={focus.icon}
                  />
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="mt-14">
              <h1 className="text-center text-2xl font-semibold text-[#111111]">
                Create your profile
              </h1>
              <p className="mt-1 text-center text-xs text-[#71717a]">
                Finish account setup
              </p>

              <div className="mt-8 flex justify-center">
                <div className="relative h-16 w-16">
                  {selectedAvatar ? (
                    <img
                      src={selectedAvatar}
                      alt="Selected profile"
                      className="h-16 w-16 rounded-full border border-[#d4d4d8] object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#d4d4d8] bg-[#f4f4f5] text-[#71717a]">
                      <UserRound size={18} />
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute -bottom-1 -right-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-button text-white shadow-sm transition hover:bg-[#5b21b6]"
                    aria-label="Upload profile picture"
                  >
                    <Camera size={14} />
                  </button>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-[#71717a]">
                Click the camera icon to upload your photo (optional)
              </p>
              <input
                ref={fileInputRef}
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarUpload}
              />

              <div className="mt-8">
                <Input
                  id="profile-name"
                  label="Enter your name"
                  placeholder="Name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleContinue}
            disabled={!canContinue}
            className="mt-16 w-full rounded-md bg-button px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5b21b6] disabled:cursor-not-allowed disabled:bg-[#b49ce6]"
          >
            Continue
          </button>
        </div>
      </div>
    </section>
  )
}
