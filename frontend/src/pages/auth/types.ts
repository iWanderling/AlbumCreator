export interface LoginPayload {
  login: string,
  password: string
}

export interface RegisterPayload {
  email: string,
  name: string,
  password: string
}

export type AuthMode = "login" | "register";