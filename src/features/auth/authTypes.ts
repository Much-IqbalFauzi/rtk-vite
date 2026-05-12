export interface User {
  id: string
  username: string
  password: string
  fullName: string
}

export interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
  isAuthenticated: boolean
}