import { get, patch, post } from '@/services/apiClient'
import { useAuthStore, type Profile } from '@/store/useAuthStore'

interface TokenPair {
  access: string
  refresh: string
}

interface AuthResponse {
  user: Profile
  tokens: TokenPair
}

export interface RegisterInput {
  name: string
  email: string
  password: string
  password_confirm: string
}

export interface LoginInput {
  email: string
  password: string
}

export async function register(input: RegisterInput): Promise<Profile> {
  const data = await post<AuthResponse>('/auth/register/', input, { skipAuth: true })
  useAuthStore.getState().setSession(data.user, data.tokens.access, data.tokens.refresh)
  return data.user
}

export async function login(input: LoginInput): Promise<Profile> {
  const data = await post<AuthResponse>('/auth/login/', input, { skipAuth: true })
  useAuthStore.getState().setSession(data.user, data.tokens.access, data.tokens.refresh)
  return data.user
}

export async function logout(): Promise<void> {
  const refresh = useAuthStore.getState().refreshToken
  try {
    if (refresh) await post('/auth/logout/', { refresh })
  } finally {
    useAuthStore.getState().logout()
  }
}

export function fetchProfile(): Promise<Profile> {
  return get<Profile>('/auth/profile/')
}

export async function updateProfile(patchBody: Partial<Profile>): Promise<Profile> {
  const data = await patch<Profile>('/auth/profile/', patchBody)
  useAuthStore.getState().setUser(data)
  return data
}

export function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  return post('/auth/password/change/', { old_password: oldPassword, new_password: newPassword })
}
