export type StoredProfile = {
  fullName: string
  avatarUrl: string
  level: string
  focus: string
}

const PROFILE_STORAGE_KEY = 'studybud.profile'

export function saveStoredProfile(profile: StoredProfile): boolean {
  if (typeof window === 'undefined') return false
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile))
    return true
  } catch {
    return false
  }
}

export function getStoredProfile(): StoredProfile | null {
  if (typeof window === 'undefined') return null

  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredProfile
    if (!parsed.fullName) return null
    return parsed
  } catch {
    return null
  }
}
