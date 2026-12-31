import type { CurrencyCode } from '@/constants/wallet';

export interface User {
  id: string;
  username: string;
  name: string;
  /** Accounts made on the register page have a username and phone number instead. */
  email?: string;
  phone?: string;
  currency?: CurrencyCode;
  details?: ProfileDetails;
  firstName?: string;
  lastName?: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

/** What the player fills in on the profile page. */
export interface ProfileDetails {
  /** YYYY-MM-DD */
  birthDate?: string;
  house?: string;
  town?: string;
  thana?: string;
  zila?: string;
  postCode?: string;
}

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
  MODERATOR = 'moderator',
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  password: string;
  confirmPassword: string;
  currency: CurrencyCode;
  /** With the country code, such as +8801700000000 */
  phone: string;
  referralCode?: string;
}

export interface ApiResponse<T = unknown> {
  data: T;
  message: string;
  success: boolean;
  errors?: Record<string, string[]>;
}
