import { UserPerson } from './user'

export interface LoginResponse {
  user: UserPerson
  access_token: string
  refresh_token?: string
  expires_in?: number
}
