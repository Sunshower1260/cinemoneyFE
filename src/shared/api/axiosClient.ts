import axios from 'axios'
import type { AxiosError, InternalAxiosRequestConfig } from 'axios'

export type ApiErrorResponse = {
    status: number
    message: string
    code?: string
    errors?: Record<string, string>
}

const TOKEN_STORAGE_KEY = 'cinemoney_super_advance_secret_key'

export const tokenStorage = {
    getToken: (): string | null => localStorage.getItem(TOKEN_STORAGE_KEY),
    setToken: (token: string): void => localStorage.setItem(TOKEN_STORAGE_KEY, token),
    clearToken: (): void => localStorage.removeItem(TOKEN_STORAGE_KEY),
}

export const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
    timeout: 10_000,
    headers: {
        'Content-Type': 'application/json',
    },
})

axiosClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
    const token = tokenStorage.getToken()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
    },
    (error: AxiosError) => Promise.reject(error),
)

axiosClient.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ApiErrorResponse>) => {
    const status = error.response?.status

    if (status === 401) {
        tokenStorage.clearToken()
        if (window.location.pathname !== '/login') {
        window.location.href = '/login'
        }
    }
const normalizedError: ApiErrorResponse = {
    status: status ?? 500,
    message:
        error.response?.data?.message ??
        error.message ??
        'Không thể kết nối tới máy chủ.',
    code: error.response?.data?.code,
    errors: error.response?.data?.errors,
    }

    return Promise.reject(normalizedError)
    },
)