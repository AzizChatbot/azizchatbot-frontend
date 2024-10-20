import { AuthUser } from 'next-jwt-auth'

export interface LoggedInUser extends AuthUser {
  email: string
  name: string
  isVerified: boolean
}