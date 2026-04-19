export interface AuthUser {
  email: string
  name: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginSuccessResponse {
  success: true
  user: AuthUser
}
