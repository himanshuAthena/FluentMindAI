import { useAuthStore } from '@/store/useAuthStore'
import { useSettingsStore } from '@/store/useSettingsStore'

/** Resolves at call time so switching Local/Live in Settings takes effect immediately. */
export function getApiBaseUrl(): string {
  const { apiEnvironment, localApiBaseUrl, liveApiBaseUrl } = useSettingsStore.getState()
  return apiEnvironment === 'live' ? liveApiBaseUrl : localApiBaseUrl
}

export class ApiError extends Error {
  readonly status: number
  readonly errors: Record<string, unknown>

  constructor(message: string, status: number, errors: Record<string, unknown> = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

interface Envelope<T> {
  success: boolean
  message: string
  data?: T
  errors?: Record<string, unknown>
}

export interface Pagination {
  count: number
  num_pages: number
  current_page: number
  page_size: number
  next: string | null
  previous: string | null
}

export interface Paginated<T> {
  results: T[]
  pagination: Pagination
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
  signal?: AbortSignal
  skipAuth?: boolean
  skipRefresh?: boolean
}

function buildUrl(path: string, params?: RequestOptions['params']): string {
  const url = new URL(`${getApiBaseUrl()}${path}`)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') url.searchParams.set(key, String(value))
    }
  }
  return url.toString()
}

let refreshPromise: Promise<string> | null = null

async function refreshAccessToken(): Promise<string> {
  if (refreshPromise) return refreshPromise

  refreshPromise = (async () => {
    const refresh = useAuthStore.getState().refreshToken
    if (!refresh) throw new ApiError('No refresh token available.', 401)

    const res = await fetch(`${getApiBaseUrl()}/auth/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh }),
    })
    const envelope = (await res.json()) as Envelope<{ access: string; refresh: string }>
    if (!res.ok || !envelope.data) {
      throw new ApiError(envelope.message ?? 'Session expired. Please log in again.', res.status)
    }

    useAuthStore.getState().setTokens(envelope.data.access, envelope.data.refresh)
    return envelope.data.access
  })()

  try {
    return await refreshPromise
  } finally {
    refreshPromise = null
  }
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, params, signal, skipAuth = false, skipRefresh = false } = options

  const headers: Record<string, string> = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (!skipAuth) {
    const accessToken = useAuthStore.getState().accessToken
    if (accessToken) headers.Authorization = `Bearer ${accessToken}`
  }

  const res = await fetch(buildUrl(path, params), {
    method,
    headers,
    signal,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (res.status === 401 && !skipAuth && !skipRefresh && useAuthStore.getState().refreshToken) {
    try {
      await refreshAccessToken()
      return request<T>(path, { ...options, skipRefresh: true })
    } catch {
      useAuthStore.getState().logout()
      throw new ApiError('Your session has expired. Please log in again.', 401)
    }
  }

  const envelope = (await res.json().catch(() => null)) as Envelope<T> | null

  if (!res.ok || !envelope) {
    if (res.status === 401) useAuthStore.getState().logout()
    throw new ApiError(
      envelope?.message ?? `Request failed (${res.status}).`,
      res.status,
      envelope?.errors ?? {},
    )
  }

  return (envelope.data ?? ({} as T)) as T
}

export function get<T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<T> {
  return request<T>(path, { ...options, method: 'GET' })
}
export function post<T>(path: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<T> {
  return request<T>(path, { ...options, method: 'POST', body })
}
export function patch<T>(path: string, body?: unknown, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<T> {
  return request<T>(path, { ...options, method: 'PATCH', body })
}
export function del<T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>): Promise<T> {
  return request<T>(path, { ...options, method: 'DELETE' })
}
